import type { Lesson } from "../../../types.ts";

export const lesson64: Lesson = {
  id: "bus-u6-lesson-6-4",
  code: "6-4",
  title: "Change, Innovation and Sustainability",
  goal: "I CAN explain types of change, sources of innovation, resistance to change and change management, and evaluate sustainable business practices and the circular economy.",
  standards: ["Paper 1", "Paper 2", "Topic 6.4"],
  vocabulary: [
    {
      term: "Incremental change",
      definition:
        "Small, gradual adjustments to existing processes or products.",
    },
    {
      term: "Radical change",
      definition:
        "Major, fundamental transformation of the business — new structure, products or markets.",
    },
    {
      term: "Innovation",
      definition:
        "Introducing new ideas, products, processes or ways of working that create value.",
    },
    {
      term: "Resistance to change",
      definition:
        "Opposition from employees or stakeholders to new ways of working.",
    },
    {
      term: "Change management",
      definition:
        "The structured process of planning, communicating and implementing change.",
    },
    {
      term: "Sustainability",
      definition:
        "Meeting present needs without compromising the ability of future generations to meet theirs.",
    },
    {
      term: "Circular economy",
      definition:
        "An economic model where resources are reused, repaired and recycled rather than discarded — 'take, make, reuse'.",
    },
    {
      term: "Corporate social responsibility (CSR)",
      definition:
        "A business's responsibility to act ethically towards society and the environment, beyond legal compliance.",
    },
  ],
  concepts: [
    {
      id: "bus-u6-change-innovation",
      title: "Managing change and innovation",
      skill:
        "Distinguish incremental and radical change, identify sources of innovation, explain resistance to change and evaluate change management approaches.",
      lesson: {
        sections: [
          {
            heading: "Types of change",
            body: "**Incremental change** involves small adjustments — improving a process, updating software, refining a product. It is low-risk and easy to implement. **Radical change** transforms the business — restructuring, new technology platforms, entering entirely new markets. It offers bigger rewards but carries higher risk and disruption.",
          },
          {
            heading: "Sources of innovation",
            body: "Innovation arises from **market pull** (responding to customer demand or complaints), **technology push** (new discoveries creating products), **process innovation** (cheaper ways to produce), and **organisational innovation** (new management or working methods). Competitors and regulations also force innovation. Successful firms build cultures that reward experimentation.",
          },
          {
            heading: "Resistance and change management",
            body: "Employees resist change due to **fear of job loss**, unfamiliarity, loss of status, or simply inertia. Effective **change management** involves clear communication of reasons, involving staff early, training and support, phased implementation, and visible leadership commitment. Lewin's model — **unfreeze, change, refreeze** — describes preparing, implementing and embedding change.",
          },
        ],
        keyFormulas: [
          {
            name: "Change types",
            statement:
              "Incremental = gradual adjustments; Radical = fundamental transformation",
          },
          {
            name: "Innovation sources",
            statement:
              "Market pull, technology push, process innovation, organisational innovation",
          },
          {
            name: "Change management",
            statement: "Unfreeze → change → refreeze",
          },
        ],
        workedExample: {
          problem:
            "A factory replaces manual assembly with robots. Two workers fear redundancy. Identify the type of change and one way to reduce resistance.",
          solution:
            "This is radical change — a fundamental shift in production method. Resistance comes from fear of job loss. Reducing it: retrain workers for maintenance/quality roles and communicate that automation improves competitiveness and job security long-term.",
        },
      },
      questions: [
        {
          id: "bus-u6-chgq1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Gradually improving an existing ordering process in small steps is an example of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Incremental change" },
              { id: "b", text: "Radical change" },
              { id: "c", text: "Disruptive innovation" },
              { id: "d", text: "Revolutionary change" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Incremental change",
                statement: "Small, gradual adjustments to existing processes.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Small step-by-step improvements are gradual, not transformational.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Incremental change",
            commonErrors: [
              "Labeling any change as 'radical' — scale and speed determine the type.",
            ],
          },
        },
        {
          id: "bus-u6-chgq2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "State three sources of innovation in a business.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Innovation sources",
                statement:
                  "Market pull, technology push, process innovation, organisational innovation, competitors/regulation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Market pull — responding to customer demand or complaints.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Technology push — new discoveries or technologies enabling new products.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Any third valid source: process innovation, organisational change, competitor/regulatory pressure.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Market pull, technology push, process or organisational innovation, competitive/regulatory pressure.",
            commonErrors: [
              "Listing outcomes (new products) rather than sources of innovation.",
            ],
          },
        },
        {
          id: "bus-u6-chgq3",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A retailer announces that half its stores will close and staff will move to online fulfilment roles within six months.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Resistance to change",
                statement:
                  "Employees resist due to fear of job loss, status loss, unfamiliarity and inertia.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Likely resistance: job security fears despite role promises, loss of familiar routines, doubt about management motives.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Communication, retraining and phased implementation can reduce resistance.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Involving staff in planning builds ownership and surfaces practical problems early.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: transparent communication plus genuine training converts resistance into support.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Resistance from job fears and unfamiliarity; manage via communication, retraining and involvement.",
            commonErrors: [
              "Assuming announcing the change is enough — people need support and involvement.",
            ],
          },
        },
        {
          id: "bus-u6-chgq4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A traditional bookshop faces falling sales as customers move online. The owner must decide between gradual online selling or a complete digital transformation.",
          parts: [
            {
              label: "a",
              prompt: "Distinguish between incremental and radical change.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain two reasons employees might resist the change.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Evaluate which approach — gradual or radical — the owner should choose.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Change types",
                statement:
                  "Incremental = small gradual steps; radical = fundamental transformation.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Incremental change makes small adjustments to existing operations.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Radical change transforms the business fundamentally — new systems, structure or markets.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Fear of job losses as roles shift online.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Loss of familiar routines, skills becoming obsolete, or distrust of management's motives.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Resistance is stronger when change is sudden and poorly communicated.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Gradual online selling is lower risk — tests demand, retains customers, builds digital skills incrementally.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "But falling sales may demand faster transformation; a hybrid 'click-and-mortar' approach balances both.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Reasoned judgement: phased transformation — quick online presence first, deeper restructuring as skills develop.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Gradual adjustments vs fundamental transformation. (b) Job fears, skill obsolescence, distrust. (c) Phased approach balancing speed and risk.",
            commonErrors: [
              "Choosing radical change without considering employee resistance and limited resources.",
            ],
          },
        },
        {
          id: "bus-u6-chgq5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Replacing a manual ordering system with an automated one overnight is an example of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Radical change" },
              { id: "b", text: "Status quo" },
              { id: "c", text: "Incremental change" },
              { id: "d", text: "Market pull" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Radical change",
                statement: "Major, fundamental transformation of the business.",
              },
            ],
            steps: [
              {
                reasoning:
                  "An overnight wholesale system replacement is fundamental, not gradual — radical change.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Radical change",
            commonErrors: [
              "Labelling any change as incremental regardless of scale.",
            ],
          },
        },
        {
          id: "bus-u6-chgq6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "'Market pull' innovation occurs when:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Government bans the old product" },
              {
                id: "b",
                text: "New technology creates products customers did not ask for",
              },
              { id: "c", text: "Competitors force a price war" },
              {
                id: "d",
                text: "Customer demand or complaints drive the development of new products",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Market pull",
                statement:
                  "Innovation responding to customer demand, needs or complaints.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Market pull is demand-led — customers pull the innovation.",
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
              "**(d)** Customer demand or complaints drive the development of new products",
            commonErrors: ["Confusing market pull with technology push."],
          },
        },
        {
          id: "bus-u6-chgq7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The most common reason employees resist organisational change is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Receiving too much training" },
              { id: "b", text: "Fear of losing their jobs or status" },
              { id: "c", text: "Being involved in planning too early" },
              { id: "d", text: "Too much communication about the change" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Resistance to change",
                statement:
                  "Employees resist due to fear of job loss, status loss, unfamiliarity and inertia.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Job and status insecurity is the leading cause of resistance.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (a) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Fear of losing their jobs or status",
            commonErrors: [
              "Thinking communication and involvement cause resistance — they reduce it.",
            ],
          },
        },
        {
          id: "bus-u6-chgq8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "In Lewin's model of change, the stage where the organisation is prepared for change is called:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Change" },
              { id: "b", text: "Refreeze" },
              { id: "c", text: "Implement" },
              { id: "d", text: "Unfreeze" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Lewin's model",
                statement: "Unfreeze → change → refreeze.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Unfreeze prepares people by challenging existing attitudes before change.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (c) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Unfreeze",
            commonErrors: [
              "Confusing unfreeze (preparation) with refreeze (embedding).",
            ],
          },
        },
        {
          id: "bus-u6-chgq9",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "'Process innovation' refers to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Entering a foreign market" },
              {
                id: "b",
                text: "Finding new or improved ways of producing goods or services",
              },
              { id: "c", text: "Changing the ownership structure" },
              { id: "d", text: "Launching an entirely new product" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Process innovation",
                statement:
                  "Improving how goods or services are produced — efficiency and cost gains.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Process innovation improves production methods rather than the product itself.",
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
              "**(b)** Finding new or improved ways of producing goods or services",
            commonErrors: [
              "Confusing process innovation with product innovation.",
            ],
          },
        },
        {
          id: "bus-u6-chgq10",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A process improvement reduces production cost per unit from $4.00 to $3.20. Calculate the percentage reduction in cost.",
          response: {
            type: "numeric",
            parts: [{ label: "Percentage reduction", answer: 20, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage reduction",
                statement: "Reduction % = (old - new) / old x 100",
              },
            ],
            steps: [
              {
                reasoning: "Apply the percentage reduction formula.",
                working: "(4.00 - 3.20) / 4.00 x 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compute the result.",
                working: "0.80 / 4.00 x 100 = 20",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the answer.",
                working: "20",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "20%",
            commonErrors: [
              "Dividing by the new cost $3.20 instead of the original $4.00.",
            ],
          },
        },
        {
          id: "bus-u6-chgq11",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "A firm spends $80,000 training 40 employees for 16 hours each. Calculate the cost per employee and the total training hours.",
          response: {
            type: "numeric",
            parts: [
              { label: "Cost per employee", answer: 2000, unit: "$" },
              { label: "Total training hours", answer: 640, unit: "hours" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Cost per unit",
                statement:
                  "Cost per employee = total cost / number of employees",
              },
              {
                kind: "formula",
                name: "Total hours",
                statement: "Total hours = hours per person x number of people",
              },
            ],
            steps: [
              {
                reasoning: "Divide total cost by employees.",
                working: "80000 / 40 = 2000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State cost per employee.",
                working: "2000",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Multiply hours per person by headcount.",
                working: "16 x 40 = 640",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State total hours.",
                working: "640",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2000 per employee; 640 total hours",
            commonErrors: ["Using the wrong denominator for each calculation."],
          },
        },
        {
          id: "bus-u6-chgq12",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain two ways a manager can reduce employee resistance to organisational change.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Managing resistance",
                statement:
                  "Communication, involvement, training and support reduce fear and build ownership.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Communicate the reasons for change clearly and honestly — reduces fear of the unknown.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Involve employees early in planning so they feel ownership of the change.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Provide training and support so new skills replace fear of obsolescence.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: support converts resistance into cooperation.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Clear communication and early involvement; training and ongoing support.",
            commonErrors: ["Announcing change without explanation or support."],
          },
        },
        {
          id: "bus-u6-chgq13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "Explain the difference between market pull and technology push as sources of innovation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Market pull",
                statement:
                  "Innovation driven by customer demand or complaints.",
              },
              {
                kind: "definition",
                name: "Technology push",
                statement:
                  "Innovation driven by new discoveries or technologies creating products.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Market pull starts with customer needs — demand pulls the product into existence.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Technology push starts with a new technology — supply pushes a product customers may not have requested.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Market pull is lower risk (demand proven) but may miss radical breakthroughs.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Technology push can create new markets but risks products nobody wants.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: pull responds to existing demand; push creates new possibilities.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Market pull = demand-led innovation; technology push = technology-led innovation.",
            commonErrors: ["Reversing the two concepts."],
          },
        },
        {
          id: "bus-u6-chgq14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "Explain why radical change carries greater risk than incremental change.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Risk of radical change",
                statement:
                  "Large transformations disrupt operations, culture and resources far more than gradual steps.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Radical change transforms core operations — failure disrupts the whole business.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It demands large investment in new systems, skills and structures.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It provokes stronger employee resistance and cultural disruption.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Incremental change can be tested and reversed step by step; radical change is harder to undo.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: bigger rewards come with bigger risk — hence phased approaches often win.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Greater disruption, cost, resistance and irreversibility — rewards are higher but so is risk.",
            commonErrors: [
              "Claiming radical change is always better or always worse.",
            ],
          },
        },
        {
          id: "bus-u6-chgq15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A bank decides to replace its branch tellers with AI chatbots and mobile banking within two years.",
          parts: [
            {
              label: "a",
              prompt:
                "Identify whether this is incremental or radical change and justify your answer.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain two reasons some employees might resist this change.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Evaluate the bank's approach to managing this change.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Change management",
                statement:
                  "Identify change type, anticipate resistance and manage it through communication and support.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Radical change — a fundamental transformation of service delivery and staffing.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Justified: replacing human tellers with AI across all branches is not a small adjustment.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Fear of redundancy — tellers' roles may disappear.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Loss of familiar routines and skills becoming obsolete.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Distrust of management motives or doubt the technology will work.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Strength: clear timeline and commitment to digital channels.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Weakness: no mention of retraining or redeployment for tellers — resistance likely.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Judgement: the change is justified but needs a retraining and communication plan.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Radical — fundamental service transformation. (b) Job fears, skill obsolescence, distrust. (c) Good direction but needs retraining plan.",
            commonErrors: [
              "Analysing the change without addressing employee resistance.",
            ],
          },
        },
        {
          id: "bus-u6-chgq16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A supermarket replaces all staffed checkouts with self-service machines.",
          parts: [
            {
              label: "a",
              prompt: "Identify one source of innovation behind this decision.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain one benefit and one drawback for customers.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Evaluate whether the supermarket should keep some staffed checkouts.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Innovation sources",
                statement:
                  "Process innovation, technology push and competitive pressure drive operational change.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Process innovation — a cheaper, faster way to run checkouts.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Alternatively technology push (self-scan tech) or competitive pressure.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Benefit: faster checkout and shorter queues for most customers.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Drawback: elderly or less confident shoppers struggle; job losses.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Keeping some staffed lanes costs more but serves vulnerable customers and reduces queue frustration.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Full removal risks alienating a customer segment and reputational damage.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Judgement: a hybrid model balances efficiency with customer service.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Process/technology innovation. (b) Speed vs accessibility problems. (c) Keep some staffed lanes — hybrid is best.",
            commonErrors: [
              "Ignoring the social and customer-service costs of automation.",
            ],
          },
        },
      ],
    },
    {
      id: "bus-u6-sustainability",
      title: "Sustainability and business responsibility",
      skill:
        "Explain sustainable business practices, the circular economy, environmental responsibility, and evaluate long-term versus short-term objectives.",
      lesson: {
        sections: [
          {
            heading: "Sustainable business practices",
            body: "Sustainable businesses reduce environmental impact through energy efficiency, waste reduction, sustainable sourcing, recyclable packaging and carbon reduction. Benefits include lower resource costs, stronger brand reputation, compliance with environmental laws, and appeal to ethically conscious consumers and investors.",
          },
          {
            heading: "The circular economy",
            body: "The traditional **linear economy** is 'take, make, dispose'. The **circular economy** keeps resources in use: **reduce** consumption, **reuse** products, **repair** rather than replace, and **recycle** materials back into production. Examples: refillable packaging, remanufactured phones, fashion resale platforms. It cuts waste and raw material costs but requires redesigning products and supply chains.",
          },
          {
            heading: "Long-term vs short-term objectives",
            body: "Short-term profit pressure can conflict with sustainability — green investments cost money now and pay off later. However, ignoring sustainability creates long-term risks: regulation, reputational damage, resource scarcity and lost customers. Exam questions often ask you to **evaluate** whether sustainable practices are compatible with profit — the strongest answers recognise both the costs and the long-term competitive advantages.",
          },
        ],
        keyFormulas: [
          {
            name: "Linear vs circular",
            statement:
              "Linear = take-make-dispose; Circular = reduce-reuse-repair-recycle",
          },
          {
            name: "Sustainability test",
            statement:
              "Meet today's needs without compromising future generations",
          },
        ],
        workedExample: {
          problem:
            "A clothing brand switches to recycled polyester and offers a take-back scheme for old garments. Identify which circular economy principles it applies.",
          solution:
            "It applies 'reduce' (recycled materials cut virgin resource use) and 'reuse/recycle' (take-back scheme returns garments to the production cycle rather than landfill).",
        },
      },
      questions: [
        {
          id: "bus-u6-susq1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "In the circular economy, products and materials are:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Reused, repaired and recycled in a closed loop",
              },
              { id: "b", text: "Used once and sent to landfill" },
              { id: "c", text: "Exported to developing countries" },
              { id: "d", text: "Incinerated for energy" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Circular economy",
                statement:
                  "Resources kept in use through reuse, repair and recycling rather than disposal.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Circular means a closed loop — resources circulate instead of being discarded.",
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
              "**(a)** Reused, repaired and recycled in a closed loop",
            commonErrors: [
              "Confusing circular economy with simple recycling — it also includes reuse and design for durability.",
            ],
          },
        },
        {
          id: "bus-u6-susq2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "State three sustainable business practices a manufacturer could adopt.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Sustainable practices",
                statement:
                  "Energy efficiency, waste reduction, sustainable sourcing, recyclable packaging, emissions cuts.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Energy efficiency — e.g. LED lighting, efficient machinery.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Waste reduction and recycling of production materials.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Any third: sustainable sourcing, recyclable packaging, emissions reduction.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Energy efficiency, waste reduction/recycling, sustainable sourcing, recyclable packaging, emissions cuts.",
            commonErrors: [
              "Listing CSR activities unrelated to environmental sustainability (e.g. charity donations alone).",
            ],
          },
        },
        {
          id: "bus-u6-susq3",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A fast-food chain is pressured by investors to cut costs and raise quarterly profits, while a consumer group demands it switch to compostable packaging.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Short vs long-term",
                statement:
                  "Short-term profit pressure can conflict with sustainability investments that pay off over time.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Compostable packaging costs more upfront — squeezing short-term margins investors demand.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "But it may attract environmentally conscious customers and avoid future regulation or reputational damage.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Refusing risks boycotts and losing market share to greener competitors.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: phased adoption balances investor pressure with long-term sustainability positioning.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Short-term cost vs long-term brand, regulatory and competitive benefits — phase it in.",
            commonErrors: [
              "Treating sustainability and profit as mutually exclusive — long-term they often align.",
            ],
          },
        },
        {
          id: "bus-u6-susq4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "An electronics manufacturer currently uses virgin plastics and landfill disposal. A consultant recommends adopting circular economy principles.",
          parts: [
            {
              label: "a",
              prompt:
                "Define the circular economy and give one example relevant to this firm.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain two benefits of sustainable practices for a business.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Evaluate whether the firm should adopt circular economy practices.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Circular economy",
                statement:
                  "Resources kept in use via reduce, reuse, repair and recycle rather than disposal.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Circular economy keeps resources circulating in a closed loop instead of take-make-dispose.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Relevant example: recycled plastics in cases, take-back/recycling scheme for old devices, modular repairable design.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Benefit: lower material/energy costs and reduced waste disposal fees over time.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Benefit: stronger brand, customer loyalty and compliance with environmental regulation.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Adoption requires redesign investment and may raise unit costs initially.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "But regulation on e-waste is tightening and consumers reward sustainable brands — first-mover advantage possible.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Reasoned judgement: adopt gradually — start with recycled inputs and take-back schemes before full redesign.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Closed-loop resource use; e.g. recycled plastics or device take-back. (b) Lower costs, brand/regulatory benefits. (c) Worthwhile phased adoption.",
            commonErrors: [
              "Ignoring the upfront costs and implementation challenges of circular practices.",
            ],
          },
        },
        {
          id: "bus-u6-susq5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The economic model described as 'take, make, dispose' is the:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sharing economy" },
              { id: "b", text: "Circular economy" },
              { id: "c", text: "Green economy" },
              { id: "d", text: "Linear economy" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Linear economy",
                statement:
                  "Resources are extracted, made into products and discarded — take, make, dispose.",
              },
            ],
            steps: [
              {
                reasoning:
                  "One-way resource flow ending in disposal = linear economy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Linear economy",
            commonErrors: ["Confusing linear (dispose) with circular (reuse)."],
          },
        },
        {
          id: "bus-u6-susq6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Designing products so they can be easily repaired, reused and recycled is an example of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Planned obsolescence" },
              { id: "b", text: "Linear production" },
              { id: "c", text: "Circular economy thinking" },
              { id: "d", text: "Outsourcing" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Circular economy",
                statement:
                  "Designing products for reuse, repair and recycling in a closed loop.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Design for repair and reuse keeps resources circulating — circular economy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Circular economy thinking",
            commonErrors: [
              "Confusing it with planned obsolescence — the opposite idea.",
            ],
          },
        },
        {
          id: "bus-u6-susq7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Meeting present needs without compromising the ability of future generations to meet theirs defines:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Globalisation" },
              { id: "b", text: "Innovation" },
              { id: "c", text: "Profit maximisation" },
              { id: "d", text: "Sustainability" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Sustainability",
                statement:
                  "Meeting present needs without compromising future generations' ability to meet theirs.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Balancing present and future needs is the definition of sustainability.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Sustainability",
            commonErrors: ["Confusing sustainability with short-term profit."],
          },
        },
        {
          id: "bus-u6-susq8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is a sustainable business practice?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ignoring emissions regulations" },
              { id: "b", text: "Designing products to break quickly" },
              { id: "c", text: "Using renewable energy and reducing waste" },
              { id: "d", text: "Sending all waste to landfill" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sustainable practices",
                statement:
                  "Energy efficiency, waste reduction, sustainable sourcing and emissions cuts.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Renewable energy and waste reduction reduce environmental impact — sustainable.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Using renewable energy and reducing waste",
            commonErrors: [
              "Choosing options that only cut costs without environmental benefit.",
            ],
          },
        },
        {
          id: "bus-u6-susq9",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "A major barrier to adopting circular economy practices is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The lack of any recycling technology" },
              {
                id: "b",
                text: "High upfront costs of redesigning products and supply chains",
              },
              { id: "c", text: "Customers refusing recycled materials" },
              { id: "d", text: "The complete absence of environmental laws" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Circular economy barrier",
                statement:
                  "Redesigning products and supply chains requires significant upfront investment.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Circular models need redesign investment before savings appear — the main barrier.",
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
              "**(b)** High upfront costs of redesigning products and supply chains",
            commonErrors: [
              "Claiming there are no barriers to circular adoption.",
            ],
          },
        },
        {
          id: "bus-u6-susq10",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A factory reduces its waste from 500 tonnes to 350 tonnes per year. Calculate the percentage reduction in waste.",
          response: {
            type: "numeric",
            parts: [{ label: "Percentage reduction", answer: 30, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage reduction",
                statement: "Reduction % = (old - new) / old x 100",
              },
            ],
            steps: [
              {
                reasoning: "Apply the percentage reduction formula.",
                working: "(500 - 350) / 500 x 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compute the result.",
                working: "150 / 500 x 100 = 30",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the answer.",
                working: "30",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "30%",
            commonErrors: [
              "Dividing by the new waste figure 350 instead of 500.",
            ],
          },
        },
        {
          id: "bus-u6-susq11",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "A firm switches from packaging costing $0.10 per unit to recycled packaging costing $0.14 per unit. It sells 200,000 units per year. Calculate the extra cost per unit and the extra annual packaging cost.",
          response: {
            type: "numeric",
            parts: [
              { label: "Extra cost per unit", answer: 0.04, unit: "$" },
              { label: "Extra annual cost", answer: 8000, unit: "$" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Unit cost difference",
                statement: "Extra per unit = new cost - old cost",
              },
              {
                kind: "formula",
                name: "Total extra cost",
                statement: "Extra annual cost = extra per unit x units sold",
              },
            ],
            steps: [
              {
                reasoning: "Find the difference per unit.",
                working: "0.14 - 0.10 = 0.04",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the extra per unit.",
                working: "0.04",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Multiply by annual unit sales.",
                working: "0.04 x 200000 = 8000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the annual extra cost.",
                working: "8000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.04 per unit; $8000 extra per year",
            commonErrors: [
              "Using the full $0.14 rather than the $0.04 difference.",
            ],
          },
        },
        {
          id: "bus-u6-susq12",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A company's CO2 emissions fall from 1200 tonnes to 900 tonnes. Calculate the percentage reduction in emissions.",
          response: {
            type: "numeric",
            parts: [{ label: "Percentage reduction", answer: 25, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage reduction",
                statement: "Reduction % = (old - new) / old x 100",
              },
            ],
            steps: [
              {
                reasoning: "Apply the percentage reduction formula.",
                working: "(1200 - 900) / 1200 x 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compute the result.",
                working: "300 / 1200 x 100 = 25",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the answer.",
                working: "25",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "25%",
            commonErrors: [
              "Dividing by the new emissions 900 instead of the original 1200.",
            ],
          },
        },
        {
          id: "bus-u6-susq13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain two benefits of sustainable business practices for a firm.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sustainability benefits",
                statement:
                  "Lower resource costs, stronger reputation, regulatory compliance and customer appeal.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Benefit one: energy efficiency and waste reduction cut material and energy costs.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Benefit two: a green image attracts ethically conscious customers and investors.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Sustainability ensures compliance with tightening environmental regulation.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: sustainable practices can lower costs and build long-term competitiveness.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Lower resource costs and stronger brand/reputation; also regulatory compliance.",
            commonErrors: [
              "Listing only environmental benefits without business benefits.",
            ],
          },
        },
        {
          id: "bus-u6-susq14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "Explain the difference between the linear economy and the circular economy.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Linear economy",
                statement:
                  "Take, make, dispose — resources are used once and discarded.",
              },
              {
                kind: "definition",
                name: "Circular economy",
                statement:
                  "Reduce, reuse, repair, recycle — resources stay in use in a closed loop.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Linear economy extracts resources, makes products and sends them to landfill or incineration.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It creates waste and depletes finite raw materials.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Circular economy keeps products and materials circulating through reuse, repair and recycling.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It cuts waste and raw material costs but needs product redesign.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: linear is one-way disposal; circular is a closed loop.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Linear = take-make-dispose; circular = reduce-reuse-repair-recycle in a closed loop.",
            commonErrors: [
              "Treating recycling alone as the whole circular economy.",
            ],
          },
        },
        {
          id: "bus-u6-susq15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "Explain why short-term profit pressure can conflict with sustainability.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Short vs long-term",
                statement:
                  "Green investments cost now and pay off later — conflicting with quarterly profit targets.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Sustainable technologies and materials usually cost more upfront.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Short-term investors and managers are judged on immediate profits, discouraging such spending.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Cutting corners on environment can inflate short-term profit.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "But ignoring sustainability builds long-term risks: regulation, reputation, resource scarcity.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: the conflict is between immediate returns and long-term viability.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Green spending costs now but pays later — short-term profit pressure discourages it despite long-term risks.",
            commonErrors: ["Claiming sustainability and profit never align."],
          },
        },
        {
          id: "bus-u6-susq16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A fashion brand currently uses virgin materials and landfill disposal but is considering circular economy practices such as recycled fabrics and a garment take-back scheme.",
          parts: [
            { label: "a", prompt: "Define the circular economy.", marks: 2 },
            {
              label: "b",
              prompt:
                "Explain two benefits of adopting circular economy practices for this brand.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Evaluate whether the brand should adopt these practices.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Circular economy",
                statement:
                  "Resources kept in use through reduce, reuse, repair and recycle rather than disposal.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Circular economy keeps resources circulating in a closed loop instead of take-make-dispose.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "For this brand: recycled fabrics and take-back schemes return garments to use.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Benefit one: recycled inputs and take-back reduce material costs and waste fees.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Benefit two: green image attracts ethically conscious customers and avoids regulation.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Further benefit: resale/remanufacture creates new revenue streams.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Adoption needs upfront investment in recycled inputs and logistics.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Fashion's fast cycles and consumer demand for novelty may limit take-back appeal.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Judgement: adopt gradually — start with recycled lines and take-back pilots.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Closed-loop resource use. (b) Cost savings, green image, resale revenue. (c) Worthwhile phased adoption.",
            commonErrors: [
              "Ignoring upfront costs and fashion-specific challenges.",
            ],
          },
        },
      ],
    },
  ],
};
