import type { Lesson } from "../../../types.ts";

export const lesson52: Lesson = {
  id: "cile-u5-lesson-5-2",
  code: "5-2",
  title: "Expository writing: comparing and analysing",
  goal: "I CAN write comparative and analytical explanations that evaluate similarities, differences and significance.",
  standards: ["0861 Writing: comparative and analytical skills"],
  vocabulary: [
    {
      term: "Comparison",
      definition: "Identifying similarities between two or more things.",
    },
    {
      term: "Contrast",
      definition: "Identifying differences between two or more things.",
    },
    {
      term: "Analysis",
      definition:
        "Breaking something down to examine its parts and relationships.",
    },
    {
      term: "Significance",
      definition: "Why something matters — its importance or consequences.",
    },
    {
      term: "Criteria",
      definition: "The standards or features used to compare things.",
    },
    {
      term: "Evaluation",
      definition: "Judging the value, quality or significance of something.",
    },
  ],
  concepts: [
    {
      id: "cile-u5-comparison-analysis",
      title: "Comparative writing",
      skill:
        "Write clear comparisons using criteria, balanced structure and analytical depth.",
      lesson: {
        sections: [
          {
            heading: "How to compare",
            body: "- **Choose criteria**: what features will you compare? (price, effectiveness, environmental impact)\n- **Be balanced**: give each subject equal treatment under each criterion.\n- **Be specific**: 'A is better' is weak; 'A costs 20% less and lasts twice as long' is strong.\n- **Analyse, don't just list**: explain WHY differences matter.",
          },
          {
            heading: "Structure options",
            body: "- **Point-by-point**: compare on criterion 1, then criterion 2 — clearer for detailed analysis.\n- **Subject-by-subject**: describe A fully, then B — simpler but risks imbalance.\n- **Hybrid**: introduce both, then alternate criteria — most flexible.",
          },
          {
            heading: "From comparison to analysis",
            body: "Comparison identifies differences; analysis explains their significance. 'Solar is cheaper than coal' is comparison; 'solar's lower cost accelerates adoption in developing countries' is analysis.",
          },
        ],
        keyFormulas: [
          {
            name: "Comparison + analysis",
            statement:
              "Identify criteria → compare fairly → analyse significance of differences.",
          },
        ],
        workedExample: {
          problem: "Compare two phones for a buyer.",
          solution:
            "Criteria: price, battery, camera. Phone A: cheaper, longer battery, weaker camera. Phone B: expensive, shorter battery, better camera. Analysis: A suits budget buyers; B suits photographers. Significance: the 'best' phone depends on the user's priorities.",
        },
      },
      questions: [
        {
          id: "cile-u5-comp-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is a criterion for comparing two schools?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Which one the writer prefers" },
              { id: "b", text: "Which school has a nicer logo" },
              { id: "c", text: "Student-teacher ratio" },
              { id: "d", text: "How long the essay is" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Criteria",
                statement:
                  "Objective features used to compare — student-teacher ratio is measurable.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A criterion is an objective standard for comparison.",
                working: "\\text{objective}",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Student-teacher ratio",
            commonErrors: ["Choosing (a) — preference is not a criterion."],
          },
        },
        {
          id: "cile-u5-comp-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is it important to treat both subjects equally in a comparison?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Balanced comparison",
                statement:
                  "Fair comparison gives each subject equal coverage under each criterion.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Unequal treatment creates bias — one subject gets more detail or praise.",
                working: "\\text{bias}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Readers cannot judge fairly if the comparison is unbalanced.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Equal treatment ensures fairness — unequal coverage creates bias and prevents readers from judging the comparison objectively.",
            commonErrors: [
              "Saying 'it is polite' — the reason is analytical fairness.",
            ],
          },
        },
        {
          id: "cile-u5-comp-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student writes: 'Solar power is better than coal.' Turn this into an analytical comparison with criteria and significance.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Analytical comparison",
                statement: "Criteria + evidence + significance analysis.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Problem: 'better' is vague — better how? on what criteria?",
                working: "\\text{vague}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix: choose criteria — cost, emissions, reliability, availability.",
                working: "\\text{criteria}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Add evidence: solar has lower emissions but intermittent; coal is reliable but polluting.",
                working: "\\text{evidence}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Add significance: solar's lower emissions matter for climate goals; coal's reliability matters for grid stability.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "e.g. 'Solar power produces no direct emissions but is intermittent; coal is reliable but polluting. For climate goals, solar's lower emissions are significant; for grid stability, coal's reliability still matters. The comparison depends on which criterion matters most.'",
            commonErrors: [
              "Adding adjectives ('much better') instead of criteria and evidence.",
            ],
          },
        },
        {
          id: "cile-u5-comp-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are writing a comparison of two things (e.g. two books, two technologies, two places).",
          parts: [
            {
              label: "a",
              prompt: "State your criteria for comparison.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Write one paragraph comparing both subjects on one criterion.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain the significance of the difference you identified.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Suggest which subject you would recommend and why.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Comparative writing",
                statement:
                  "Criteria → fair comparison → significance analysis → justified recommendation.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Two or more clear criteria stated.",
                working: "\\text{criteria}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Criteria are relevant and measurable.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Both subjects treated equally under the criterion.",
                working: "\\text{balanced}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Specific evidence provided for each.",
                working: "\\text{evidence}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Clear and accurate.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Significance of difference explained.",
                working: "\\text{significance}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Link to real-world implication.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Recommendation made with justification.",
                working: "\\text{recommendation}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Justification references criteria.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) clear criteria (b) balanced evidence-based paragraph (c) significance explained (d) justified recommendation",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Clear relevant criteria.",
                part: "a",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "a" },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Balanced, evidence-based paragraph.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Significance explained.",
                part: "c",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "c" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Justified recommendation.",
                part: "d",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "d" },
            ],
            commonErrors: [
              "In (b) favouring one subject — comparison requires balance.",
            ],
          },
        },
        {
          id: "cile-u5-comp-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which structure gives the clearest comparison for detailed analysis?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Alphabetical order" },
              { id: "b", text: "Subject-by-subject" },
              { id: "c", text: "Point-by-point (criterion by criterion)" },
              { id: "d", text: "Random paragraphs" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Point-by-point",
                statement:
                  "Comparing criterion by criterion keeps treatment balanced and analysis clear.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Point-by-point alternates subjects under each criterion — balanced and easy to analyse.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Point-by-point (criterion by criterion)",
            commonErrors: [
              "Choosing (a) — subject-by-subject risks imbalance in detailed comparisons.",
            ],
          },
        },
        {
          id: "cile-u5-comp-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why must a comparison treat each subject equally under each criterion?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Balanced comparison",
                statement:
                  "Fairness requires equal treatment — otherwise the comparison is biased, not analytical.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Unequal treatment makes the comparison a disguised argument for one side.",
                working: "\\text{bias}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Only balanced coverage lets the reader judge which is 'better' for their own needs.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Balance prevents bias: if one subject gets more detail or kinder criteria, the comparison is an argument, not a fair analysis the reader can use.",
            commonErrors: [
              "Saying balance is 'polite' — it is an analytical requirement for validity.",
            ],
          },
        },
        {
          id: "cile-u5-comp-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A student plans to compare three phones using the criteria price, battery life, camera quality and warranty. How many criteria will the comparison use?",
          response: {
            type: "numeric",
            parts: [{ label: "Criteria", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Criteria",
                statement:
                  "Criteria are the features used to compare — count each named feature.",
              },
            ],
            steps: [
              {
                reasoning: "Price, battery, camera, warranty = 4 criteria.",
                working: "4",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "4",
            commonErrors: [
              "Counting the phones (3) instead of the criteria (4).",
            ],
          },
        },
        {
          id: "cile-u5-comp-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which sentence moves beyond comparison into analysis?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Phone A costs less than Phone B." },
              { id: "b", text: "Both phones have screens." },
              {
                id: "c",
                text: "Phone A's lower price makes it accessible to budget buyers, widening its potential market.",
              },
              { id: "d", text: "Phone B has a better camera." },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Comparison vs analysis",
                statement:
                  "Comparison identifies differences; analysis explains their significance.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only (b) explains WHY the price difference matters — market access.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(c)** Phone A's lower price makes it accessible to budget buyers, widening its potential market.",
            commonErrors: [
              "Choosing (a) or (c) — those state differences without explaining significance.",
            ],
          },
        },
        {
          id: "cile-u5-comp-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student writes: 'Solar power is better than coal.' Turn this into a criterion-based comparison with analysis.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Analytical comparison",
                statement:
                  "Compare on named criteria, then explain why the differences matter.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Problem: 'better' is vague — better on which criteria?",
                working: "\\text{vague}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Name criteria: cost, emissions, reliability, availability.",
                working: "\\text{criteria}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Compare fairly under each criterion with specific evidence.",
                working: "\\text{evidence}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Analyse significance: e.g. lower emissions matter for climate goals; cost matters for adoption.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "e.g. 'Solar is cheaper per unit over its lifetime and produces no direct emissions, while coal is cheaper to build but emits CO2. Solar's advantage matters most for climate targets; coal's for baseload reliability where sun is scarce.'",
            commonErrors: [
              "Listing criteria but never explaining why the differences matter.",
            ],
          },
        },
        {
          id: "cile-u5-comp-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "A comparison covers 3 criteria (cost, quality, durability) for 2 products. How many product-criterion points must be addressed to keep the comparison balanced?",
          response: {
            type: "numeric",
            parts: [{ label: "Points needed", answer: 6 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Balanced coverage",
                statement:
                  "Balance means every subject is treated under every criterion.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each of 2 products must be addressed under each of 3 criteria: 2 × 3 = 6 points.",
                working: "2 × 3 = 6",
                marks: 2,
                markCode: "AO2",
              },
            ],
            finalAnswer: "6",
            commonErrors: [
              "Answering 3 — that covers each criterion once but only one product.",
            ],
          },
        },
        {
          id: "cile-u5-comp-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What are 'criteria' in a comparison?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The subjects' names" },
              { id: "b", text: "The writer's favourite features" },
              {
                id: "c",
                text: "The standards or features used to judge both subjects",
              },
              { id: "d", text: "The number of words in the essay" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Criteria",
                statement:
                  "Criteria are the agreed features used to compare subjects fairly.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Criteria are the measuring standards — price, quality, etc. — applied to both subjects.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(c)** The standards or features used to judge both subjects",
            commonErrors: [
              "Choosing (a) — preference is not a criterion; fairness requires neutral standards.",
            ],
          },
        },
        {
          id: "cile-u5-comp-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain the difference between 'point-by-point' and 'subject-by-subject' comparison structures.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Comparison structures",
                statement:
                  "Point-by-point alternates subjects per criterion; subject-by-subject covers each fully.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Point-by-point: criterion 1 for A and B, then criterion 2 for A and B — detailed and balanced.",
                working: "\\text{criterion-first}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Subject-by-subject: describe A completely, then B — simpler but risks imbalance.",
                working: "\\text{subject-first}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Effect: point-by-point suits analysis; subject-by-subject suits brief or descriptive comparisons.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Point-by-point compares both subjects under each criterion in turn (balanced, analytical); subject-by-subject describes one fully before the other (simpler, but risks favouring the first).",
            commonErrors: [
              "Saying subject-by-subject is 'wrong' — it is a valid choice for simpler comparisons.",
            ],
          },
        },
        {
          id: "cile-u5-comp-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A comparison identifies 6 differences and 2 similarities across 4 criteria. How many distinct comparison points does it contain?",
          response: {
            type: "numeric",
            parts: [{ label: "Comparison points", answer: 8 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Comparison points",
                statement:
                  "Each stated similarity or difference is one comparison point.",
              },
            ],
            steps: [
              {
                reasoning: "6 + 2 = 8 comparison points.",
                working: "6+2=8",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "8",
            commonErrors: [
              "Answering 4 — that is the number of criteria, not the comparison points found.",
            ],
          },
        },
        {
          id: "cile-u5-comp-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which sentence best shows the SIGNIFICANCE of a difference found in a comparison?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Phone A and Phone B both have cameras." },
              { id: "b", text: "Phone B is newer." },
              { id: "c", text: "Phone A is cheaper than Phone B." },
              {
                id: "d",
                text: "Phone A's lower price means students on tight budgets can afford it, widening access to smartphone learning.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Significance",
                statement:
                  "Significance explains why a difference matters in real terms.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(b) links the price difference to affordability and learning access — real-world significance.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(d)** Phone A's lower price means students on tight budgets can afford it, widening access to smartphone learning.",
            commonErrors: [
              "Choosing (a) — stating the difference is comparison, not significance.",
            ],
          },
        },
        {
          id: "cile-u5-comp-q15",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "A student compares two sports and writes only: 'Football is more popular. Basketball is more skilful.' Identify two weaknesses and improve one of them.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Analytical comparison",
                statement:
                  "Weak comparisons lack criteria, evidence and significance.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Weakness 1: no criteria — 'popular' and 'skilful' are undefined and unmeasured.",
                working: "\\text{no criteria}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Weakness 2: no evidence or significance — claims are unsupported assertions.",
                working: "\\text{no evidence}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Improvement: define criteria (e.g. participation numbers, skill ceiling) and support with evidence.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Improvement: analyse significance — e.g. popularity affects funding and access.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Improved version is specific, balanced and analytical.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Weaknesses: vague criteria and unsupported claims. Improved: 'By participation numbers football is more popular globally (FIFA reports ~4 billion fans), while basketball demands a higher individual skill ceiling (shooting accuracy, ball handling). Popularity affects funding; skill ceiling affects elite development pathways.'",
            commonErrors: [
              "Identifying weaknesses but not actually improving the writing.",
            ],
          },
        },
        {
          id: "cile-u5-comp-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are writing a comparison of two things (e.g. two products, two places, two methods).",
          parts: [
            {
              label: "a",
              prompt: "Introduce both subjects and state your criteria.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Compare the subjects under two criteria, treating each fairly.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Analyse the significance of one key difference.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Conclude with a balanced judgement about which suits which purpose or user.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Comparative writing",
                statement:
                  "Criteria → balanced comparison → significance → balanced judgement.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Both subjects introduced; criteria named clearly.",
                working: "\\text{intro+criteria}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Purpose of comparison stated.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning:
                  "Two criteria compared with each subject treated equally.",
                working: "\\text{balanced criteria}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Specific evidence used, not vague adjectives.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "One difference's significance explained.",
                working: "\\text{significance}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Significance links to a real consequence.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Conclusion gives a balanced judgement.",
                working: "\\text{judgement}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Judgement recognises different users/purposes.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Conclusion is convincing and fair.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) subjects + criteria (b) balanced criterion comparison (c) difference significance (d) balanced purpose-dependent judgement",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Clear intro and criteria.",
                part: "a",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "a" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Balanced evidence-based comparison.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Biased or vague.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Clear significance explained.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Missing.",
                part: "c",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Balanced purpose-dependent judgement.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial judgement.",
                part: "d",
              },
            ],
            commonErrors: [
              "In (d) declaring one subject 'the winner' without recognising different users or purposes.",
            ],
          },
        },
      ],
    },
    {
      id: "cile-u5-analytical-exposition",
      title: "Analytical exposition",
      skill:
        "Write analytical explanations that break down complex ideas into components and explain relationships.",
      lesson: {
        sections: [
          {
            heading: "What analysis is",
            body: "Analysis breaks a complex idea into parts and explains how they relate:\n\n- **Decompose**: what are the components?\n- **Relate**: how do they interact?\n- **Explain**: why does this matter?",
          },
          {
            heading: "Analytical structure",
            body: "- **Introduce the whole**: what you are analysing and why.\n- **Examine parts**: each component or aspect in turn.\n- **S synthesise**: how the parts create the whole — the significance.",
          },
          {
            heading: "Analytical language",
            body: "- 'This shows that...', 'This suggests...', 'The significance is...'\n- 'On one hand... on the other...' for balanced analysis.\n- 'Consequently', 'therefore', 'as a result' for logical links.",
          },
        ],
        keyFormulas: [
          {
            name: "Analysis structure",
            statement:
              "Introduce whole → examine parts → synthesise significance.",
          },
        ],
        workedExample: {
          problem: "Analyse why a school might have low attendance.",
          solution:
            "Components: transport issues, engagement, school culture, external factors (work, caring). Relationships: transport affects attendance directly; engagement affects it indirectly. Significance: solutions must address multiple components, not just one.",
        },
      },
      questions: [
        {
          id: "cile-u5-anal-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the first step in analytical writing?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Write the conclusion" },
              { id: "b", text: "Give your opinion" },
              { id: "c", text: "Introduce the whole you will analyse" },
              { id: "d", text: "List random facts" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Analytical structure",
                statement:
                  "Start by introducing the whole before examining parts.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Analysis begins with the whole, then breaks into parts.",
                working: "\\text{whole first}",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Introduce the whole you will analyse",
            commonErrors: [
              "Choosing (a) — analysis is objective, not opinion-led.",
            ],
          },
        },
        {
          id: "cile-u5-anal-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain the difference between description and analysis.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Analysis vs description",
                statement:
                  "Description says what; analysis explains how and why.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Description: states facts — 'The school has low attendance.'",
                working: "\\text{what}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Analysis: breaks down causes — 'Low attendance results from transport gaps, disengagement, and competing responsibilities.'",
                working: "\\text{how/why}",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Description states what something is or does; analysis breaks it into components and explains how and why they produce the observed result.",
            commonErrors: [
              "Saying 'analysis is longer' — it is deeper, not just longer.",
            ],
          },
        },
        {
          id: "cile-u5-anal-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student writes: 'The internet is good and bad.' Develop this into an analytical explanation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Analytical development",
                statement:
                  "Break 'good and bad' into specific aspects and explain their mechanisms.",
              },
            ],
            steps: [
              {
                reasoning: "Problem: 'good and bad' is vague — which aspects?",
                working: "\\text{vague}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix: identify aspects — information access, communication, commerce, privacy, attention.",
                working: "\\text{aspects}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Explain mechanisms: 'good' = instant information; 'bad' = attention fragmentation and privacy risks.",
                working: "\\text{mechanisms}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Synthesis: the internet's value depends on how these aspects are managed.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "e.g. 'The internet democratizes information access but fragments attention and creates privacy risks. Its net value depends on whether users and regulators manage these trade-offs — it is neither inherently good nor bad, but a tool whose effects depend on use.'",
            commonErrors: [
              "Listing pros and cons without explaining mechanisms or synthesising.",
            ],
          },
        },
        {
          id: "cile-u5-anal-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are writing an analytical explanation of a complex topic (e.g. climate change, social media's effect on society, how a machine works).",
          parts: [
            {
              label: "a",
              prompt: "Introduce the topic and state what you will analyse.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Identify two or three components or aspects.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain how one component works or contributes.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Synthesis: explain the overall significance or how parts create the whole.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Analytical structure",
                statement: "Whole → parts → synthesis.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Topic introduced clearly with analytical purpose.",
                working: "\\text{introduction}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Scope defined.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Components identified logically.",
                working: "\\text{components}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Components cover the topic adequately.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "One component explained accurately.",
                working: "\\text{explanation}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Mechanism or contribution clear.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Synthesis explains how parts create the whole.",
                working: "\\text{synthesis}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Significance stated.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Conclusion is insightful.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) clear analytical introduction (b) logical components (c) accurate component explanation (d) insightful synthesis",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Clear introduction.",
                part: "a",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "a" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Logical components.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Missing.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Accurate explanation.",
                part: "c",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "c" },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Insightful synthesis.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial.",
                part: "d",
              },
            ],
            commonErrors: [
              "In (d) repeating parts instead of synthesising the whole.",
            ],
          },
        },
        {
          id: "cile-u5-anal-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which step comes LAST in analytical writing?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Introduce the whole" },
              { id: "b", text: "Synthesise the significance" },
              { id: "c", text: "List examples" },
              { id: "d", text: "Examine the parts" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Analytical structure",
                statement: "Introduce whole → examine parts → synthesise.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Synthesis — explaining how parts create the whole — closes the analysis.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Synthesise the significance",
            commonErrors: [
              "Choosing (b) — examining parts is the middle step, not the last.",
            ],
          },
        },
        {
          id: "cile-u5-anal-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "In analysis, what is the difference between 'components' and 'relationships'?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Components and relationships",
                statement:
                  "Components are the parts; relationships are how the parts interact.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Components: the distinct elements being analysed (e.g. transport, engagement, culture).",
                working: "\\text{parts}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Relationships: how components affect each other — analysis explains interactions, not just lists parts.",
                working: "\\text{interactions}",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Components are the individual parts being examined; relationships are the ways those parts interact and influence each other — analysis must explain both.",
            commonErrors: [
              "Listing components without ever explaining how they relate.",
            ],
          },
        },
        {
          id: "cile-u5-anal-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A student analyses why a school canteen succeeds and identifies these components: food quality, price, location and opening hours.",
          response: {
            type: "numeric",
            parts: [
              { label: "Components identified", answer: 4 },
              { label: "Minimum relationships to explain", answer: 2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Analysis parts",
                statement:
                  "Count named components; relationships need at least two interactions explained.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Food quality, price, location, opening hours = 4 components.",
                working: "4",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning:
                  "At least 2 relationships (e.g. price affects sales, location affects footfall) must be explained for real analysis.",
                working: "2",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "4 components, minimum 2 relationships",
            commonErrors: [
              "Counting only 3 components — 'opening hours' is a separate component.",
            ],
          },
        },
        {
          id: "cile-u5-anal-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which phrase is most appropriate for balanced analytical writing?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "In my opinion, obviously..." },
              { id: "b", text: "Everyone knows that..." },
              { id: "c", text: "This proves that the writer is right." },
              { id: "d", text: "On one hand... on the other hand..." },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Analytical language",
                statement:
                  "'On one hand... on the other' signals balanced consideration of aspects.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Balanced analytical phrasing weighs aspects without asserting opinion.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** On one hand... on the other hand...",
            commonErrors: [
              "Choosing (c) — analysis is objective; 'in my opinion' signals argument, not analysis.",
            ],
          },
        },
        {
          id: "cile-u5-anal-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student writes: 'Social media is bad for teenagers.' Develop this into an analytical explanation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Analytical development",
                statement:
                  "Break the claim into components and explain their mechanisms and relationships.",
              },
            ],
            steps: [
              {
                reasoning: "Problem: 'bad' is vague — bad in what way?",
                working: "\\text{vague}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Identify components: attention, sleep, self-esteem, social connection.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Explain mechanisms: e.g. blue light disrupts sleep; comparison harms self-esteem; but connection can support wellbeing.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Synthesis: effect depends on usage patterns and platform design.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "e.g. 'Social media affects teenagers through several components: late-night scrolling disrupts sleep, curated feeds distort self-image, yet it also enables social support. Its net effect depends on usage patterns and design features such as time limits.'",
            commonErrors: [
              "Listing 'good and bad' points without mechanisms or synthesis.",
            ],
          },
        },
        {
          id: "cile-u5-anal-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An analysis of smartphone addiction identifies 3 components: attention, sleep and social interaction. How many components does the analysis examine?",
          response: {
            type: "numeric",
            parts: [{ label: "Components", answer: 3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Components",
                statement:
                  "Each named aspect is one component of the analysis.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Attention, sleep, social interaction = 3 components.",
                working: "3",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "3",
            commonErrors: [
              "Counting 'smartphone addiction' itself as a component — it is the whole being analysed.",
            ],
          },
        },
        {
          id: "cile-u5-anal-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is 'synthesis' in an analytical explanation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Listing all the parts" },
              { id: "b", text: "Adding more examples" },
              {
                id: "c",
                text: "Explaining how the parts create the whole and why it matters",
              },
              { id: "d", text: "Repeating the introduction" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Synthesis",
                statement:
                  "Synthesis explains how analysed parts combine to produce the whole.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Synthesis is the final move — relating parts to the whole's significance.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(c)** Explaining how the parts create the whole and why it matters",
            commonErrors: [
              "Choosing (a) — listing parts is decomposition, not synthesis.",
            ],
          },
        },
        {
          id: "cile-u5-anal-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why a conclusion that only repeats the analysed parts is not a true synthesis.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Synthesis vs repetition",
                statement:
                  "Synthesis must relate parts to the whole; repetition just restates them.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Repetition adds no new understanding — the reader already has the parts.",
                working: "\\text{redundant}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Synthesis explains interactions and emergent significance — how parts make the whole.",
                working: "\\text{emergent}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Without synthesis the analysis is incomplete — it describes but does not explain.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Repeating parts restates known information; synthesis explains how the parts interact to produce the whole and states why that matters — the analytical payoff.",
            commonErrors: [
              "Saying synthesis 'sounds better' — it performs a different cognitive function.",
            ],
          },
        },
        {
          id: "cile-u5-anal-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "An analysis has 4 components. The conclusion relates 3 of them to the whole. How many components remain unaddressed in the synthesis?",
          response: {
            type: "numeric",
            parts: [{ label: "Unaddressed", answer: 1 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Complete synthesis",
                statement:
                  "Synthesis should account for every component examined.",
              },
            ],
            steps: [
              {
                reasoning: "4 - 3 = 1 component unaddressed.",
                working: "4-3=1",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "1",
            commonErrors: [
              "Answering 3 — that is how many WERE addressed, not how many were missed.",
            ],
          },
        },
        {
          id: "cile-u5-anal-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which sentence is SYNTHESIS rather than description of a part?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The school has 800 students." },
              { id: "b", text: "Some students care for siblings." },
              { id: "c", text: "Transport problems reduce attendance." },
              {
                id: "d",
                text: "Because transport, engagement and family responsibilities interact, solutions must address several components at once.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Synthesis",
                statement:
                  "Synthesis relates parts to the whole and draws the analytical conclusion.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(b) relates the components to the overall pattern and its implication — the whole, not one part.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(d)** Because transport, engagement and family responsibilities interact, solutions must address several components at once.",
            commonErrors: [
              "Choosing (a) — that describes one component's effect, not the whole.",
            ],
          },
        },
        {
          id: "cile-u5-anal-q15",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "A student 'analyses' a topic by writing: 'First, X is important. Second, Y is important. Third, Z is important.' Explain why this fails as analysis and rewrite the approach.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Real analysis",
                statement:
                  "Analysis explains components AND their relationships AND the significance of the whole.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Problem 1: 'important' is vague — important how, and for what?",
                working: "\\text{vague}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Problem 2: no relationships explained — parts are listed in isolation.",
                working: "\\text{no relations}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix: define what each component does and how they interact.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix: synthesise — explain what the combined effect means.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Result is explanatory, not just a list of claims.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "It fails because it lists parts with vague claims and no relationships or synthesis. Rewrite: define each component's role, explain how they interact (e.g. X enables Y), and conclude with the significance of the whole.",
            commonErrors: [
              "Adding longer descriptions of each part without adding relationships.",
            ],
          },
        },
        {
          id: "cile-u5-anal-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are writing an analytical explanation of a complex topic (e.g. why a team succeeds, how a city grows, what makes a lesson effective).",
          parts: [
            {
              label: "a",
              prompt:
                "Introduce the whole you will analyse and state why it matters.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Identify and examine two or three components or aspects.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain one relationship between two components.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Synthesise: explain how the parts create the whole and state its significance.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Analytical structure",
                statement:
                  "Whole → parts → relationships → synthesis of significance.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Whole introduced clearly with purpose.",
                working: "\\text{whole}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Why it matters stated.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Components identified and individually explained.",
                working: "\\text{components}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Coverage is adequate for the topic.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "A genuine relationship between two components explained.",
                working: "\\text{relationship}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Interaction is specific, not vague.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Synthesis explains how parts create the whole.",
                working: "\\text{synthesis}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Significance clearly stated.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Conclusion is insightful.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) clear whole + purpose (b) examined components (c) explained relationship (d) whole-creating synthesis + significance",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Clear whole and purpose.",
                part: "a",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "a" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Examined components.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Listed without explanation.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Specific relationship explained.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or missing.",
                part: "c",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Insightful synthesis.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial synthesis.",
                part: "d",
              },
            ],
            commonErrors: [
              "In (d) restating the parts instead of explaining how they combine into the whole.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cile-u5-comparison-analysis-notes",
      title: "Comparison and analysis — revision notes",
      summary:
        "Comparative criteria, analytical structure, and moving from description to significance.",
      sections: [
        {
          heading: "Comparison",
          body: "Choose criteria → treat subjects equally → provide evidence → analyse significance. Avoid vague 'better/worse' — specify how and why.",
        },
        {
          heading: "Analysis",
          body: "Introduce whole → examine parts → synthesise significance. Description says what; analysis explains how and why.",
        },
        {
          heading: "Writing checklist",
          body: "Are criteria clear and fair? Is the analysis balanced? Does the conclusion synthesise rather than repeat?",
        },
      ],
    },
  ],
};
