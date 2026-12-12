import type { Lesson } from "../../../types.ts";

export const lesson53: Lesson = {
  id: "bus-u5-lesson-5-3",
  code: "5-3",
  title: "Remuneration and performance appraisal",
  goal: "I CAN explain payment methods, describe performance appraisal systems and evaluate their effectiveness.",
  standards: ["Paper 1", "Paper 2", "Topic 5.3"],
  vocabulary: [
    {
      term: "Remuneration",
      definition:
        "The total reward for work: basic pay plus bonuses, benefits and incentives.",
    },
    {
      term: "Time rate",
      definition: "Pay calculated per hour or per week worked.",
    },
    { term: "Piece rate", definition: "Pay calculated per unit produced." },
    {
      term: "Salary",
      definition:
        "Fixed regular payment, usually monthly, for professional or salaried staff.",
    },
    {
      term: "Wage",
      definition: "Pay usually calculated hourly, often for manual workers.",
    },
    {
      term: "Performance-related pay",
      definition: "Pay or bonuses linked to measured performance targets.",
    },
    {
      term: "Performance appraisal",
      definition: "A formal review of an employee's work against objectives.",
    },
    {
      term: "360-degree appraisal",
      definition:
        "Feedback collected from managers, peers, subordinates and customers.",
    },
  ],
  concepts: [
    {
      id: "bus-u5-pay",
      title: "Methods of remuneration",
      skill:
        "Compare time rates, piece rates, salaries, bonuses and performance-related pay.",
      lesson: {
        sections: [
          {
            heading: "Time-based and output-based pay",
            body: "**Time rate** (hourly wage or monthly salary) pays for hours worked — simple, secure, but may not reward effort. **Piece rate** pays per unit produced — strongly incentivises output (Taylor's system) but can reduce quality and cause stress. Most modern systems combine a base pay with variable elements.",
          },
          {
            heading: "Variable and performance pay",
            body: "**Bonuses** reward exceeding targets; **commission** pays sales staff a percentage of sales; **profit-related pay** shares company profits. **Performance-related pay (PRP)** links pay to measured results — motivating if targets are fair, demotivating if targets are impossible or metrics flawed.",
          },
          {
            heading: "Choosing a pay system",
            body: "Match pay to the work: routine tasks suit time rates; measurable output suits piece rates; sales suit commission. Consider morale, quality, fairness and cost. High-powered incentives can backfire — workers may sacrifice quality or teamwork for personal targets. Exam questions ask you to recommend and justify a system for a scenario.",
          },
        ],
        keyFormulas: [
          { name: "Time rate", statement: "Pay = hours worked x hourly rate" },
          {
            name: "Piece rate",
            statement: "Pay = units produced x rate per unit",
          },
          {
            name: "Commission",
            statement: "Pay = percentage of sales achieved",
          },
        ],
        workedExample: {
          problem:
            "A factory pays $12 per hour. A worker completes 45 hours. Calculate the gross pay.",
          solution: "Gross pay = 45 x 12 = $540.",
        },
      },
      questions: [
        {
          id: "bus-u5-pay-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A sales assistant earns 5% of the value of everything she sells. This is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Piece rate" },
              { id: "b", text: "Commission" },
              { id: "c", text: "Overtime pay" },
              { id: "d", text: "A salary" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Commission",
                statement: "Payment as a percentage of sales achieved.",
              },
            ],
            steps: [
              {
                reasoning: "Percentage of sales value is commission.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Commission",
            commonErrors: [
              "Confusing commission (sales %) with piece rate (per unit).",
            ],
          },
        },
        {
          id: "bus-u5-pay-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A worker earns $11 per hour and works 38 hours. Calculate gross pay.",
          response: {
            type: "numeric",
            parts: [{ label: "Gross pay", answer: 418, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Time rate",
                statement: "Pay = hours x hourly rate",
              },
            ],
            steps: [
              {
                reasoning: "Apply the time-rate formula.",
                working: "38 \\times 11",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply.",
                working: "418",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the gross pay.",
                working: "418",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$418$",
            commonErrors: ["Using weekly rate instead of hourly."],
          },
        },
        {
          id: "bus-u5-pay-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain why piece-rate pay might reduce product quality.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Piece-rate risk",
                statement: "Pay per unit incentivises speed over quality.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Workers are paid per unit, so rushing increases earnings.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Careful work takes longer and earns less — a perverse incentive.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Quality checks may be skipped or defects ignored to keep pace.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: pure output incentives can undermine quality.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Speed is rewarded, careful work is not — workers sacrifice quality for volume.",
            commonErrors: ["Assuming piece rate always improves quality."],
          },
        },
        {
          id: "bus-u5-pay-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A software company wants to motivate its developers to ship features faster.",
          parts: [
            {
              label: "a",
              prompt:
                "Describe two remuneration methods the company could use.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain why performance-related pay might suit software developers.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Evaluate the risk of paying purely by number of features shipped.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Remuneration design",
                statement:
                  "Pay should match measurable, quality-relevant outputs.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Salary plus annual bonus linked to project delivery.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Performance-related pay or profit-sharing scheme.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Developer output is measurable (features, bugs fixed, deadlines met).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "PRP links effort directly to reward, motivating faster delivery.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Attractive to skilled workers who value earning for results.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Risk: quantity over quality — bugs, rushed code, no teamwork.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Balanced judgement — combine output with quality metrics.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Salary + bonus, PRP. (b) Measurable output, direct incentive. (c) Quantity incentives risk poor quality — balance metrics.",
            commonErrors: ["Ignoring quality when rewarding output."],
          },
        },
        {
          id: "bus-u5-pay-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A time rate is best described as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Pay calculated per unit produced" },
              { id: "b", text: "A share of company profits" },
              { id: "c", text: "Pay calculated per hour or per week worked" },
              { id: "d", text: "A percentage of sales achieved" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Time rate",
                statement: "Pay calculated per hour or per week worked.",
              },
            ],
            steps: [
              {
                reasoning: "Time rate pays for time worked, not output.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Pay calculated per hour or per week worked",
            commonErrors: ["Confusing time rate with piece rate."],
          },
        },
        {
          id: "bus-u5-pay-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Under a piece-rate system, a worker is paid:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A fixed monthly salary regardless of output" },
              { id: "b", text: "For each unit produced" },
              { id: "c", text: "Only when weekly targets are missed" },
              { id: "d", text: "A percentage of the firm's profits" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Piece rate",
                statement: "Pay calculated per unit produced.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Piece rate rewards output — pay rises with units produced.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** For each unit produced",
            commonErrors: ["Thinking piece rate is a fixed salary."],
          },
        },
        {
          id: "bus-u5-pay-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which statement best distinguishes a salary from a wage?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Salaries are always higher than wages" },
              {
                id: "b",
                text: "A salary is usually a fixed regular payment, often monthly, while a wage is usually calculated hourly",
              },
              { id: "c", text: "Salaries are paid per unit produced" },
              { id: "d", text: "Wages are paid only to managers" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Salary vs wage",
                statement:
                  "Salary = fixed regular payment, usually monthly; wage = usually hourly pay.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The difference is the calculation basis: fixed regular vs hourly.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(b)** Salary is fixed regular pay; wage is usually hourly",
            commonErrors: [
              "Claiming salaries are always higher — it is about payment structure.",
            ],
          },
        },
        {
          id: "bus-u5-pay-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A bonus is best described as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A loan repaid through payroll" },
              { id: "b", text: "The basic hourly rate of pay" },
              {
                id: "c",
                text: "An extra payment for exceeding targets or performing well",
              },
              { id: "d", text: "Pay deducted for poor performance" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Bonus",
                statement:
                  "Extra payment linked to exceeding targets or good performance.",
              },
            ],
            steps: [
              {
                reasoning: "A bonus rewards performance above the basic pay.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(c)** An extra payment for exceeding targets or performing well",
            commonErrors: ["Confusing bonuses with basic pay or deductions."],
          },
        },
        {
          id: "bus-u5-pay-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Profit-related pay means employees receive:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A share of the company's profits" },
              { id: "b", text: "A fixed amount regardless of results" },
              { id: "c", text: "A bonus for working overtime" },
              { id: "d", text: "Pay only when targets are missed" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Profit-related pay",
                statement: "Pay that shares company profits with employees.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Profit-related pay links reward to company profitability.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** A share of the company's profits",
            commonErrors: [
              "Confusing profit-sharing with individual performance bonuses.",
            ],
          },
        },
        {
          id: "bus-u5-pay-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A factory pays $3.50 per unit produced under a piece-rate system. A worker makes 240 units. Calculate the gross pay.",
          response: {
            type: "numeric",
            parts: [{ label: "Gross pay", answer: 840, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Piece rate",
                statement: "Pay = units produced x rate per unit",
              },
            ],
            steps: [
              {
                reasoning: "Apply the piece-rate formula.",
                working: "240 \\times 3.50",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply.",
                working: "840",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the gross pay.",
                working: "840",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$840$",
            commonErrors: ["Using hours worked instead of units produced."],
          },
        },
        {
          id: "bus-u5-pay-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A salesperson earns 8% commission on her sales. She sells $85,000 worth of products. Calculate her commission.",
          response: {
            type: "numeric",
            parts: [{ label: "Commission", answer: 6800, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Commission",
                statement: "Commission = percentage x sales / 100",
              },
            ],
            steps: [
              {
                reasoning: "Apply the commission percentage to sales.",
                working: "85000 \\times 0.08",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply.",
                working: "6800",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the commission.",
                working: "6800",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$6,800$",
            commonErrors: ["Using 8 instead of 0.08 — gives 680,000."],
          },
        },
        {
          id: "bus-u5-pay-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "An employee works 40 hours at $15 per hour plus 6 hours of overtime paid at $22.50 per hour. Calculate total gross pay.",
          response: {
            type: "numeric",
            parts: [{ label: "Gross pay", answer: 735, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Overtime pay",
                statement:
                  "Gross pay = (standard hours x rate) + (overtime hours x overtime rate)",
              },
            ],
            steps: [
              {
                reasoning: "Calculate standard pay.",
                working: "40 \\times 15",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Standard pay = $600.",
                working: "600",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Calculate overtime pay.",
                working: "6 \\times 22.50",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total = 600 + 135 = $735.",
                working: "735",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$735$",
            commonErrors: ["Paying overtime hours at the standard rate."],
          },
        },
        {
          id: "bus-u5-pay-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is an advantage of paying workers on a time-rate basis?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It removes the need for supervision" },
              { id: "b", text: "It rewards each unit produced" },
              {
                id: "c",
                text: "It gives workers a secure, predictable income",
              },
              { id: "d", text: "It always maximises output per worker" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Time-rate pay",
                statement:
                  "Pay for hours worked — simple, secure, predictable.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Time-rate pay is secure and predictable and suits work where output is hard to measure.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(c)** It gives workers a secure, predictable income",
            commonErrors: [
              "Listing a disadvantage of time rates as an advantage.",
            ],
          },
        },
        {
          id: "bus-u5-pay-q14",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "Explain why performance-related pay can motivate employees.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Performance-related pay",
                statement:
                  "Pay or bonuses linked to measured performance targets.",
              },
            ],
            steps: [
              {
                reasoning:
                  "It links reward directly to effort and results, so harder work earns more.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Clear targets give employees a goal to aim for.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "However, motivation depends on targets being fair and achievable.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: PRP motivates when targets are realistic and metrics accurate.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "It ties reward to results — motivating if targets are fair and measurable.",
            commonErrors: ["Ignoring that unfair targets can demotivate."],
          },
        },
        {
          id: "bus-u5-pay-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain why a piece-rate pay system can create conflict between workers and managers.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Piece-rate conflict",
                statement:
                  "Output-based pay can pit speed against quality and fairness.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Workers rush to maximise units, which can reduce quality and increase defects.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Managers must police quality and set rates — disputes arise over what counts as a 'unit'.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Faster or luckier workers earn more, which some see as unfair.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: piece rates need careful rate-setting and quality controls to avoid conflict.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Speed vs quality disputes and arguments over rates and fairness.",
            commonErrors: [
              "Assuming piece rate always benefits both sides equally.",
            ],
          },
        },
        {
          id: "bus-u5-pay-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A call centre must choose a pay system for its 40 customer-service handlers.",
          parts: [
            {
              label: "a",
              prompt:
                "Describe two remuneration methods suitable for call handlers.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Recommend one method and justify your choice.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Evaluate the risk of paying handlers purely on commission for sales made.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Remuneration design",
                statement:
                  "Pay should match measurable, quality-relevant outputs.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Hourly time rate for handling calls plus a team bonus.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Performance-related pay linked to call targets or customer satisfaction scores.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Recommended: time rate + PRP — secure base pay motivates without desperation.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Justified because call handling includes quality, not just volume.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Risk: pure commission pressures staff to push sales hard, harming service quality and teamwork.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Reasoned judgement — commission alone is risky for service roles.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Time rate + bonus, PRP. (b) Time rate + PRP for balance. (c) Pure commission risks poor service and stress.",
            commonErrors: [
              "Ignoring service quality when choosing pay for service staff.",
            ],
          },
        },
        {
          id: "bus-u5-pay-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Pay calculated per hour or per week worked is called a:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Piece rate" },
              { id: "b", text: "Bonus" },
              { id: "c", text: "Commission" },
              { id: "d", text: "Time rate" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Time rate",
                statement: "Pay calculated per hour or per week worked.",
              },
            ],
            steps: [
              {
                reasoning: "Payment based on time worked is a time rate.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (c) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Time rate",
            commonErrors: [
              "Confusing time rate with piece rate or commission.",
            ],
          },
        },
        {
          id: "bus-u5-pay-q18",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A worker is paid 4.25 dollars per unit produced and makes 320 units. Calculate the gross pay.",
          response: {
            type: "numeric",
            parts: [{ label: "Gross pay", answer: 1360, unit: "dollars" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Piece rate",
                statement: "Pay = units produced x rate per unit",
              },
            ],
            steps: [
              {
                reasoning: "Multiply units produced by the rate per unit.",
                working: "320 \\times 4.25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply.",
                working: "1360",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the gross pay.",
                working: "1360",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1,360$",
            commonErrors: ["Using hours worked instead of units produced."],
          },
        },
        {
          id: "bus-u5-pay-q19",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Explain why performance-related pay motivates employees only when targets are fair.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Performance-related pay",
                statement:
                  "Pay linked to measured targets motivates effort when targets are achievable.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Fair targets give employees a realistic goal they believe they can reach.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The link between effort and reward makes harder work more attractive.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Impossible or unfair targets demotivate and create stress or resentment.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: PRP motivates when metrics are accurate and targets achievable.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "It motivates when targets are achievable and measured fairly; unfair targets demotivate.",
            commonErrors: [
              "Assuming all performance pay automatically motivates.",
            ],
          },
        },
        {
          id: "bus-u5-pay-q20",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A salesperson receives a percentage of the value of sales she makes. This is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Salary" },
              { id: "b", text: "Piece rate" },
              { id: "c", text: "Profit-related pay" },
              { id: "d", text: "Commission" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Commission",
                statement: "Pay as a percentage of sales achieved.",
              },
            ],
            steps: [
              {
                reasoning: "A percentage of sales value is commission.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Commission",
            commonErrors: [
              "Confusing commission with piece rate or profit-sharing.",
            ],
          },
        },
        {
          id: "bus-u5-pay-q21",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Under a pure piece-rate system, workers may reduce quality because:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "They are paid for time rather than output" },
              { id: "b", text: "Quality checks become stricter" },
              {
                id: "c",
                text: "Rushing to produce more units can increase earnings",
              },
              { id: "d", text: "Bonuses are guaranteed" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Piece-rate risk",
                statement:
                  "Output incentives can reward speed over careful work.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Pay per unit encourages maximum output, which can conflict with quality.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(c)** Rushing to produce more units can increase earnings",
            commonErrors: [
              "Assuming piece-rate pay automatically improves quality.",
            ],
          },
        },
        {
          id: "bus-u5-pay-q22",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Profit-related pay gives employees:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A bonus for working overtime" },
              { id: "b", text: "Pay per unit produced" },
              { id: "c", text: "A share of company profits" },
              { id: "d", text: "A fixed salary only" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Profit-related pay",
                statement: "Employees share in company profits.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Profit-related pay links rewards to company profitability.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** A share of company profits",
            commonErrors: [
              "Confusing profit-sharing with individual output pay.",
            ],
          },
        },
        {
          id: "bus-u5-pay-q23",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "A worker earns 14.50 dollars per hour for 36 standard hours and 21.75 dollars per hour for 4 overtime hours. Calculate total gross pay.",
          response: {
            type: "numeric",
            parts: [{ label: "Gross pay", answer: 609, unit: "dollars" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Gross pay with overtime",
                statement:
                  "Gross pay = standard hours x rate + overtime hours x overtime rate",
              },
            ],
            steps: [
              {
                reasoning: "Calculate standard pay.",
                working: "36 \\times 14.50",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Standard pay = 522.",
                working: "522",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Calculate overtime pay and add.",
                working: "4 \\times 21.75 = 87; 522 + 87 = 609",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gross pay = 609.",
                working: "609",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$609$",
            commonErrors: [
              "Paying overtime hours at the standard hourly rate.",
            ],
          },
        },
        {
          id: "bus-u5-pay-q24",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A warehouse must choose a pay system for 50 packers whose output is easy to count. Recommend a remuneration method and justify your choice.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Remuneration design",
                statement:
                  "Pay should match measurable output and role requirements.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A piece-rate or hybrid system suits work where output per worker is measurable.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It rewards effort and can raise productivity in a packing role.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A base time rate may be added to reduce income insecurity and quality risks.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Pure piece rate could encourage rushing and careless packing.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Recommendation should balance incentives with quality and fairness.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Reasoned conclusion linked to the warehouse scenario.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A hybrid piece-rate/time-rate system is likely best — incentives output while limiting quality risk.",
            commonErrors: [
              "Choosing pure piece rate without considering quality.",
            ],
          },
        },
        {
          id: "bus-u5-pay-q25",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A main disadvantage of paying workers on a pure time-rate basis is that it:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Is impossible to calculate" },
              { id: "b", text: "Requires measuring every unit" },
              { id: "c", text: "Always rewards higher output" },
              { id: "d", text: "May not motivate workers to increase output" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Time-rate limitation",
                statement:
                  "Pay for time may not reward extra effort or output.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Because pay does not rise with output, effort may not be rewarded.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** May not motivate workers to increase output",
            commonErrors: [
              "Listing an advantage of time rates as a disadvantage.",
            ],
          },
        },
        {
          id: "bus-u5-pay-q26",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain the difference between a bonus and commission as methods of remuneration.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Bonus vs commission",
                statement:
                  "Bonus rewards target achievement; commission is a percentage of sales.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A bonus is an extra payment for exceeding targets or performing well.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Commission is calculated directly as a percentage of sales achieved.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Bonuses may apply to any role, while commission is mainly used in sales.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: both are variable pay but are triggered differently.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A bonus rewards meeting a target; commission pays a percentage of sales.",
            commonErrors: [
              "Treating commission and bonus as identical systems.",
            ],
          },
        },
        {
          id: "bus-u5-pay-q27",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "A salesperson receives a monthly salary of 3,200 dollars plus 4% commission on sales of 75,000 dollars. Calculate total remuneration for the month.",
          response: {
            type: "numeric",
            parts: [{ label: "Total pay", answer: 6200, unit: "dollars" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Total remuneration",
                statement:
                  "Total pay = salary + commission percentage x sales / 100",
              },
            ],
            steps: [
              {
                reasoning: "Calculate commission.",
                working: "75000 \\times 0.04",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Commission = 3000.",
                working: "3000",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Add salary and commission.",
                working: "3200 + 3000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total = 6200.",
                working: "6200",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$6,200$",
            commonErrors: [
              "Forgetting to add the base salary to the commission.",
            ],
          },
        },
      ],
    },
    {
      id: "bus-u5-appraisal",
      title: "Performance appraisal",
      skill:
        "Describe performance appraisal methods and evaluate their benefits and limitations.",
      lesson: {
        sections: [
          {
            heading: "What appraisal involves",
            body: "**Performance appraisal** is a formal review where manager and employee assess work against agreed objectives — usually annually. It identifies strengths, weaknesses, training needs and promotion potential. Appraisals link pay, promotion and development to performance, making expectations explicit.",
          },
          {
            heading: "Appraisal methods",
            body: "**Manager appraisal** is most common — the line manager reviews the employee. **Self-appraisal** has the employee assess themselves first. **360-degree appraisal** collects feedback from managers, peers, subordinates and customers — rounded but time-consuming. **Management by objectives (MBO)** sets specific targets and reviews achievement against them.",
          },
          {
            heading: "Benefits and problems",
            body: "Benefits: clear feedback, identifies training needs, motivates through recognition, supports pay and promotion decisions. Problems: subjectivity and bias, 'halo effect' (one good trait colours all judgments), time cost, and employee anxiety. Well-designed appraisals use objective criteria and two-way discussion.",
          },
        ],
        keyFormulas: [
          {
            name: "Appraisal purpose",
            statement:
              "Review performance against objectives; identify development needs",
          },
          {
            name: "Methods",
            statement: "Manager, self, 360-degree, management by objectives",
          },
        ],
        workedExample: {
          problem:
            "A company wants feedback on managers from their own teams. Which appraisal method fits?",
          solution:
            "360-degree appraisal — it collects feedback from subordinates (and peers/customers), revealing how the manager is seen from below, not just self or top-down view.",
        },
      },
      questions: [
        {
          id: "bus-u5-app-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A formal review of an employee's work against set objectives is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Job analysis" },
              { id: "b", text: "Performance appraisal" },
              { id: "c", text: "Grievance" },
              { id: "d", text: "Induction" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Performance appraisal",
                statement: "Formal review of work against objectives.",
              },
            ],
            steps: [
              {
                reasoning: "Review against objectives = performance appraisal.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Performance appraisal",
            commonErrors: [
              "Confusing appraisal (review) with appraisal of the job itself (job analysis).",
            ],
          },
        },
        {
          id: "bus-u5-app-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "In a 360-degree appraisal, feedback is collected from:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only external consultants" },
              { id: "b", text: "Only the employee's manager" },
              { id: "c", text: "Managers, peers, subordinates and customers" },
              { id: "d", text: "Only the employee" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "360-degree appraisal",
                statement:
                  "Feedback gathered from multiple directions: manager, peers, subordinates, customers.",
              },
            ],
            steps: [
              {
                reasoning:
                  "360-degree means feedback from all around the employee.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (c) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Managers, peers, subordinates and customers",
            commonErrors: ["Thinking 360-degree means only upward feedback."],
          },
        },
        {
          id: "bus-u5-app-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain the 'halo effect' as a problem in performance appraisal.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Halo effect",
                statement:
                  "One positive (or negative) trait colours the whole appraisal.",
              },
            ],
            steps: [
              {
                reasoning:
                  "If an employee is liked or has one standout skill, the appraiser may rate all areas highly.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Weaknesses go unreported because overall impression dominates.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Objective criteria and structured forms reduce but do not eliminate the bias.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: subjectivity undermines appraisal reliability.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "One good trait inflates all ratings — weaknesses are missed.",
            commonErrors: [
              "Confusing halo effect with leniency (rating everyone high).",
            ],
          },
        },
        {
          id: "bus-u5-app-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A sales team must meet quarterly targets. Management wants to link pay to performance.",
          parts: [
            {
              label: "a",
              prompt:
                "Describe how performance appraisal could support the pay decision.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain two benefits of linking pay to appraisal results.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Evaluate the risk of basing pay purely on sales figures.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Appraisal-pay link",
                statement:
                  "Appraisal provides evidence for performance-related pay decisions.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Appraisal measures achievement against targets — the evidence for bonuses.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Makes pay decisions objective and explainable.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Motivates staff to perform — rewards effort and results.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Attracts and retains high performers.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Aligns individual effort with company objectives.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Risk: pure sales ignore quality, teamwork and long-term customer relationships.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Balanced judgement — combine sales with other measures.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Appraisal provides objective evidence for pay. (b) Motivation, retention, alignment. (c) Sales-only ignores quality and teamwork.",
            commonErrors: ["Ignoring non-sales contributions in sales roles."],
          },
        },
        {
          id: "bus-u5-app-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The main purpose of performance appraisal is to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Set the employee's salary permanently" },
              {
                id: "b",
                text: "Review work against objectives and identify development needs",
              },
              { id: "c", text: "Decide who to hire" },
              { id: "d", text: "Replace the need for training" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Appraisal purpose",
                statement:
                  "Review performance against objectives; identify development needs.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Appraisal reviews performance and feeds development, pay and promotion decisions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(b)** Review work against objectives and identify development needs",
            commonErrors: ["Thinking appraisal is only about pay decisions."],
          },
        },
        {
          id: "bus-u5-app-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Management by objectives (MBO) involves:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Collecting feedback from customers only" },
              {
                id: "b",
                text: "Setting specific targets and reviewing achievement against them",
              },
              {
                id: "c",
                text: "The manager rating the employee without discussion",
              },
              { id: "d", text: "A peer voting system for promotions" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Management by objectives",
                statement:
                  "Setting specific targets and reviewing achievement against them.",
              },
            ],
            steps: [
              {
                reasoning:
                  "MBO centres on agreed objectives and reviewing results.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(b)** Setting specific targets and reviewing achievement against them",
            commonErrors: ["Confusing MBO with general manager appraisal."],
          },
        },
        {
          id: "bus-u5-app-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "In a self-appraisal, the employee:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Is rated only by subordinates" },
              { id: "b", text: "Is assessed by an external consultant" },
              { id: "c", text: "Skips the appraisal entirely" },
              {
                id: "d",
                text: "Rates their own performance before discussion with the manager",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Self-appraisal",
                statement:
                  "The employee assesses their own work as part of the review.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Self-appraisal means the employee evaluates their own performance.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (a) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** Rates their own performance before discussion with the manager",
            commonErrors: [
              "Confusing self-appraisal with 360-degree feedback.",
            ],
          },
        },
        {
          id: "bus-u5-app-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The 'halo effect' in appraisal refers to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Focusing only on recent mistakes" },
              { id: "b", text: "Rating all employees the same" },
              { id: "c", text: "Giving everyone the highest rating" },
              {
                id: "d",
                text: "One positive or negative trait colouring the whole appraisal",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Halo effect",
                statement:
                  "One positive (or negative) trait colours the whole appraisal.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The halo effect lets one trait dominate all judgments.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** One positive or negative trait colouring the whole appraisal",
            commonErrors: ["Confusing halo effect with leniency bias."],
          },
        },
        {
          id: "bus-u5-app-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Three appraisers score an employee 4.2, 3.8 and 4.0 out of 5. Calculate the mean score.",
          response: {
            type: "numeric",
            parts: [{ label: "Mean score", answer: 4.0 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mean score",
                statement: "Mean = sum of scores / number of scores",
              },
            ],
            steps: [
              {
                reasoning: "Add the three scores.",
                working: "4.2 + 3.8 + 4.0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total = 12.",
                working: "12",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Divide by 3.",
                working: "12 \\div 3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4.0$ out of $5$",
            commonErrors: [
              "Dividing by 5 (the max score) instead of 3 appraisers.",
            ],
          },
        },
        {
          id: "bus-u5-app-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "An employee's annual salary is $45,000 and she receives a performance bonus of 10%. Calculate the bonus.",
          response: {
            type: "numeric",
            parts: [{ label: "Bonus", answer: 4500, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Performance bonus",
                statement: "Bonus = salary x percentage / 100",
              },
            ],
            steps: [
              {
                reasoning: "Apply 10% to the salary.",
                working: "45000 \\times 0.10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply.",
                working: "4500",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the bonus.",
                working: "4500",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4,500$",
            commonErrors: ["Using 10 instead of 0.10 — gives 450,000."],
          },
        },
        {
          id: "bus-u5-app-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "An employee scores 4, 3 and 5 out of 5 on three appraisal criteria. Which calculation gives their percentage score?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "(4 + 3 + 5) / 5" },
              { id: "b", text: "(4 + 3 + 5) / 3" },
              { id: "c", text: "(4 + 3 + 5) / 15 x 100" },
              { id: "d", text: "(4 + 3 + 5) x 5" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage score",
                statement: "Percentage = (total marks / maximum marks) x 100",
              },
            ],
            steps: [
              {
                reasoning:
                  "Total = 12 out of a maximum of 15, expressed as a percentage.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** (4 + 3 + 5) / 15 x 100",
            commonErrors: [
              "Dividing by 5 (one criterion's max) instead of 15 (all criteria).",
            ],
          },
        },
        {
          id: "bus-u5-app-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is a benefit of performance appraisal for the business?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It is always completely free of bias" },
              { id: "b", text: "It guarantees promotion for good performers" },
              { id: "c", text: "It removes the need for clear objectives" },
              {
                id: "d",
                text: "It identifies strengths, weaknesses and development needs",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Appraisal benefits",
                statement:
                  "Clear feedback, identifies training needs, motivates through recognition.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Appraisal reveals where training or support is needed and makes expectations explicit.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** It identifies strengths, weaknesses and development needs",
            commonErrors: [
              "Overstating appraisal as a guarantee or bias-free.",
            ],
          },
        },
        {
          id: "bus-u5-app-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "Explain why performance appraisals can make employees anxious and how firms can reduce this.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Appraisal anxiety",
                statement:
                  "Appraisals feel judgemental; two-way discussion reduces fear.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Employees may fear criticism or losing pay or promotion.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Subjective judgments and past grievances can heighten the anxiety.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Firms reduce anxiety through preparation, self-appraisal and two-way discussion.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: fair, transparent appraisals build trust rather than fear.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Fear of judgement — reduced by preparation, self-assessment and open dialogue.",
            commonErrors: [
              "Suggesting appraisals should be abolished rather than improved.",
            ],
          },
        },
        {
          id: "bus-u5-app-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain why performance appraisals should rely on objective criteria wherever possible.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Objective criteria",
                statement:
                  "Measurable targets reduce bias and make appraisals defensible.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Subjective judgments vary between appraisers and invite bias such as the halo effect.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Objective criteria — targets, outputs, errors — give consistent, comparable evidence.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "They make pay and promotion decisions explainable and reduce disputes.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: objective criteria make appraisals fairer and more credible.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Objective criteria reduce bias, improve consistency and make decisions defensible.",
            commonErrors: [
              "Claiming all appraisals can be fully objective — some roles need judgement.",
            ],
          },
        },
        {
          id: "bus-u5-app-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "A digital marketing agency's roles change quickly as platforms and tools evolve.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Appraisal frequency",
                statement:
                  "Fast-changing roles may need more frequent reviews than annual appraisals.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Annual appraisals may miss rapid skill changes and shifting objectives.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "More frequent or project-based reviews track performance in real time.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "However, frequent appraisals cost management time and can feel bureaucratic.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The right frequency balances feedback value against time cost.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: dynamic roles justify more frequent, lighter-touch reviews.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Annual appraisals may be too slow for fast-changing roles — more frequent reviews help.",
            commonErrors: [
              "Assuming one appraisal frequency suits every business.",
            ],
          },
        },
        {
          id: "bus-u5-app-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A retail store wants to link annual pay rises to appraisal results for its 60 shop assistants.",
          parts: [
            {
              label: "a",
              prompt:
                "Describe how performance appraisal could support the pay-rise decision.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain two benefits of linking pay rises to appraisal results.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Evaluate the risk of using subjective appraisals for pay decisions.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Appraisal-pay link",
                statement:
                  "Appraisal provides evidence for performance-related pay decisions.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Appraisal measures achievement against targets — the evidence for pay rises.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Makes pay decisions objective and explainable to staff.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Motivates staff to perform — rewards effort and results.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Attracts and retains higher performers.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Risk: biased or inconsistent appraisals lead to unfair pay and disputes.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Mitigation: use objective criteria, structured forms and calibration.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Appraisal provides evidence for pay rises. (b) Motivation and retention. (c) Subjectivity risks unfair pay — use objective criteria.",
            commonErrors: [
              "Linking pay to appraisal without ensuring appraisal quality.",
            ],
          },
        },
        {
          id: "bus-u5-app-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The main purpose of performance appraisal is to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Set the recruitment budget" },
              { id: "b", text: "Replace all training" },
              { id: "c", text: "Negotiate union pay claims" },
              {
                id: "d",
                text: "Review work against objectives and identify development needs",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Performance appraisal",
                statement: "A formal review of work against agreed objectives.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Appraisal reviews performance and identifies strengths, weaknesses and training needs.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** Review work against objectives and identify development needs",
            commonErrors: [
              "Confusing appraisal with recruitment or negotiation.",
            ],
          },
        },
        {
          id: "bus-u5-app-q18",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A firm appraises 60 employees. Each appraisal takes 1.5 hours at an average cost of 22 dollars per hour. Calculate the total appraisal cost.",
          response: {
            type: "numeric",
            parts: [{ label: "Total cost", answer: 1980, unit: "dollars" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Appraisal cost",
                statement:
                  "Total cost = employees x hours per appraisal x hourly cost",
              },
            ],
            steps: [
              {
                reasoning: "Calculate total appraisal hours.",
                working: "60 \\times 1.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Hours = 90.",
                working: "90",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Multiply by hourly cost.",
                working: "90 \\times 22",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1,980$",
            commonErrors: ["Forgetting to multiply by the 60 employees."],
          },
        },
        {
          id: "bus-u5-app-q19",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Explain how management by objectives (MBO) works as an appraisal method.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Management by objectives",
                statement:
                  "Specific targets are set and achievement is reviewed.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Manager and employee agree clear, measurable objectives.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "At review, actual performance is compared with the targets.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The discussion identifies reasons for success or shortfall.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: MBO makes appraisal objective and linked to agreed goals.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Objectives are agreed, performance is measured against them, and results guide development.",
            commonErrors: ["Describing MBO as a one-sided manager judgement."],
          },
        },
        {
          id: "bus-u5-app-q20",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "In self-appraisal, the employee:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Assesses their own performance before discussion with the manager",
              },
              { id: "b", text: "Sets company-wide targets" },
              { id: "c", text: "Is reviewed only by customers" },
              { id: "d", text: "Replaces the manager completely" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Self-appraisal",
                statement:
                  "Employee assesses their own performance before review.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Self-appraisal starts with the employee's own assessment.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(a)** Assesses their own performance before discussion with the manager",
            commonErrors: [
              "Confusing self-appraisal with a manager-only review.",
            ],
          },
        },
        {
          id: "bus-u5-app-q21",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain the benefits and limitations of 360-degree appraisal.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "360-degree appraisal",
                statement:
                  "Feedback comes from managers, peers, subordinates and customers.",
              },
            ],
            steps: [
              {
                reasoning:
                  "It gives a rounded view from several perspectives, not just the line manager.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It can reveal strengths and weaknesses missed by one reviewer.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "However, collecting many responses is time-consuming and may be inconsistent.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: useful for development but costly and needs careful design.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "360-degree appraisal gives broader feedback but is expensive and complex to administer.",
            commonErrors: [
              "Claiming 360-degree feedback is always more accurate.",
            ],
          },
        },
        {
          id: "bus-u5-app-q22",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The halo effect in appraisal occurs when:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "One good trait leads the manager to rate all areas highly",
              },
              { id: "b", text: "Appraisals are held monthly" },
              { id: "c", text: "Employees set their own targets" },
              { id: "d", text: "Peers provide anonymous feedback" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Halo effect",
                statement:
                  "One positive trait influences judgement of all traits.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Halo effect means a strong impression colours the whole appraisal.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (a) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(a)** One good trait leads the manager to rate all areas highly",
            commonErrors: [
              "Confusing the halo effect with objective measurement.",
            ],
          },
        },
        {
          id: "bus-u5-app-q23",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Five employees receive appraisal scores of 4, 5, 3, 4 and 2. Calculate the average score.",
          response: {
            type: "numeric",
            parts: [{ label: "Average", answer: 3.6 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Average",
                statement: "Average = sum of scores / number of scores",
              },
            ],
            steps: [
              {
                reasoning: "Add the scores.",
                working: "4 + 5 + 3 + 4 + 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total = 18.",
                working: "18",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Divide by five.",
                working: "18 / 5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3.6$",
            commonErrors: ["Dividing by four instead of five scores."],
          },
        },
        {
          id: "bus-u5-app-q24",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "Evaluate the benefits of regular performance appraisal for both employees and the business.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Appraisal benefits",
                statement:
                  "Appraisal gives feedback, supports pay/promotion and identifies development needs.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Employees receive clear feedback on strengths and areas to improve.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The business can link pay, promotion and training to measured performance.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Regular review can motivate staff through recognition and clear expectations.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "However, appraisal can cause anxiety if criteria are unclear or biased.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Well-designed appraisal uses objective criteria and two-way discussion.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Reasoned conclusion — benefits depend on fairness and consistency.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Appraisal improves feedback, motivation and HR decisions if it is fair, objective and regular.",
            commonErrors: [
              "Listing only employee benefits or only business benefits.",
            ],
          },
        },
        {
          id: "bus-u5-app-q25",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A main reason businesses carry out appraisals is to:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Identify training needs and support pay or promotion decisions",
              },
              { id: "b", text: "Eliminate the need for job descriptions" },
              { id: "c", text: "Replace supervision entirely" },
              { id: "d", text: "Avoid all performance discussions" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Appraisal purpose",
                statement:
                  "Appraisal links performance to feedback, training, pay and promotion.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Appraisal identifies development needs and informs reward decisions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (a) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(a)** Identify training needs and support pay or promotion decisions",
            commonErrors: ["Thinking appraisal is only a disciplinary tool."],
          },
        },
        {
          id: "bus-u5-app-q26",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain how a business can reduce bias in its appraisal system.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Fair appraisal",
                statement:
                  "Objective criteria and structured review reduce bias.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Use clear, job-related criteria and standard appraisal forms.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Train appraisers and require evidence for each rating.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Multiple assessors or calibration can check consistency across managers.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: structure and evidence make appraisals fairer and more defensible.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Clear criteria, evidence, training and consistency checks reduce appraisal bias.",
            commonErrors: ["Relying only on the manager's personal opinion."],
          },
        },
        {
          id: "bus-u5-app-q27",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which approach makes appraisal most objective?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only the employee's self-assessment is used" },
              {
                id: "b",
                text: "Review uses measurable criteria linked to agreed objectives",
              },
              { id: "c", text: "Manager relies on personal impressions" },
              { id: "d", text: "Appraisal questions are unrelated to the job" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Objective appraisal",
                statement:
                  "Measurable criteria linked to objectives reduce subjectivity.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Measurable, job-related criteria provide objective evidence.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(b)** Review uses measurable criteria linked to agreed objectives",
            commonErrors: [
              "Confusing subjective impressions with objective review.",
            ],
          },
        },
      ],
    },
  ],
};
