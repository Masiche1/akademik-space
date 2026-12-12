import type { Lesson } from "../../../types.ts";

export const lesson23: Lesson = {
  id: "oles-u2-lesson-2-3",
  code: "2-3",
  title: "Writing summaries under word limits",
  goal: "I CAN write a complete summary within a strict word limit.",
  standards: ["1120 Writing: summary under constraint"],
  vocabulary: [
    {
      term: "Word limit",
      definition: "Maximum words allowed, e.g. 'not more than 60 words'.",
    },
    {
      term: "Draft",
      definition: "A first version you improve before final submission.",
    },
    { term: "Count", definition: "To check the number of words used." },
    { term: "Concise", definition: "Brief but complete — no wasted words." },
    {
      term: "Priority",
      definition: "Deciding which points deserve the limited space.",
    },
  ],
  concepts: [
    {
      id: "oles-u2-wordlimit",
      title: "Working to a word limit",
      skill: "Fit all key points into the allowed number of words.",
      lesson: {
        sections: [
          {
            heading: "Strategy",
            body: "Decide the word budget first: divide the limit by the number of key points. Write one sentence per main idea, then count. If over the limit, cut examples and linking words first — never cut a key point.",
          },
          {
            heading: "Common mistakes",
            body: "Students waste words on introductions ('This text is about...'), quotations, and minor details. A summary needs no introduction — start directly with the first main point. Compound sentences save words.",
          },
        ],
        keyFormulas: [
          {
            name: "Budget",
            statement:
              "limit ÷ key points = words per point; cut details first.",
          },
        ],
        workedExample: {
          problem:
            "Limit: 30 words. Text has 3 main points. Draft uses 42 words. How to fix?",
          solution:
            "Remove the introduction (6 words) and one example (6 words) → 30 words with all three points kept.",
        },
      },
      questions: [
        {
          id: "oles-u2-wl-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "If your summary is over the word limit, you should first…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Remove a whole key point" },
              { id: "b", text: "Remove details and examples, keep key points" },
              { id: "c", text: "Ignore the limit" },
              { id: "d", text: "Add an introduction" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Word limit",
                statement: "Cut details before key points.",
              },
            ],
            steps: [
              {
                reasoning: "Key points have priority; details are expendable.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Remove details, keep key points",
          },
        },
        {
          id: "oles-u2-wl-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why should a summary have no introduction like 'This text is about...'?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "No padding",
                statement: "Introductions waste the word budget.",
              },
            ],
            steps: [
              {
                reasoning: "Every word counts toward the limit.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Start directly with the first main point instead.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Introductions waste words; start with the first main point.",
          },
        },
        {
          id: "oles-u2-wl-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain a step-by-step method for writing a summary within a word limit.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Limited summary method",
                statement: "Budget → draft → count → trim details.",
              },
            ],
            steps: [
              {
                reasoning:
                  "List the key points and divide the word limit among them.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Draft one sentence per point in your own words.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Count the words and compare with the limit.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "If over, cut examples and linking words — never key points.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "Budget words → draft → count → trim details only.",
          },
        },
        {
          id: "oles-u2-wl-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Word-limit technique review.",
          parts: [
            {
              label: "a",
              prompt: "What should you do first with the limit?",
              marks: 2,
            },
            { label: "b", prompt: "What wastes words in summaries?", marks: 2 },
            {
              label: "c",
              prompt: "What do you cut first when over limit?",
              marks: 2,
            },
            { label: "d", prompt: "Why keep all key points?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Word limit",
                statement: "Budget first; cut details; keep every key point.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Divide the limit by the number of key points to budget words.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Correct first step.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning:
                  "Introductions, quotations, examples, repeated linking words.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Two valid wastes.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "Examples and minor details first — never key points.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct priority.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "Missing a key point loses coverage marks — worse than a slightly long summary.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Explains trade-off.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Connects to marking.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) budget words (b) padding wastes (c) cut details (d) coverage beats brevity",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct.",
                part: "a",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or wrong.",
                part: "a",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or wrong.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or wrong.",
                part: "c",
              },
              {
                level: "Level 2",
                marks: "1-3",
                descriptor: "Correct.",
                part: "d",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or wrong.",
                part: "d",
              },
            ],
          },
        },
        {
          id: "oles-u2-wl-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Your summary draft is 70 words but the limit is 60. The first thing to do is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Stop counting words" },
              {
                id: "b",
                text: "Cut examples and details, keep the key points",
              },
              { id: "c", text: "Delete a whole key point" },
              { id: "d", text: "Add an introduction" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Word limit",
                statement: "Cut details before key points.",
              },
            ],
            steps: [
              {
                reasoning: "Details are expendable; key points are not.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Cut details, keep key points",
          },
        },
        {
          id: "oles-u2-wl-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A summary has a word limit of 80 and the text has 4 main points. If each point gets an equal share of the budget, how many words per point?",
          response: {
            type: "numeric",
            parts: [{ label: "words per point", answer: 20 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Word budget",
                statement: "Limit ÷ key points.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Divide the limit by the number of key points: 80 ÷ 4.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "80 ÷ 4 = 20.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "20 words per point",
          },
        },
        {
          id: "oles-u2-wl-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Name two things that waste words in a summary.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Word wasters",
                statement: "Padding and minor detail.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Any two: introductions, quotations, examples, repeated linking words.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Both identified as non-essential.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "e.g. introductions and quotations (also: examples, repeated linking words).",
          },
        },
        {
          id: "oles-u2-wl-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Compound sentences save words because…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "They are always longer" },
              { id: "b", text: "They repeat points" },
              { id: "c", text: "They add opinions" },
              { id: "d", text: "They join ideas with fewer linking words" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Concise writing",
                statement: "Fewer words, same content.",
              },
            ],
            steps: [
              {
                reasoning: "Joining ideas removes extra linking words.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Fewer linking words",
          },
        },
        {
          id: "oles-u2-wl-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A summary draft has 75 words; the limit is 60. The 8-word introduction is removed, leaving 67 words.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) words over the limit at first", answer: 15 },
              {
                label: "(b) words remaining over after cutting intro",
                answer: 7,
              },
              {
                label: "(c) total words to cut from the original draft",
                answer: 15,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Trimming",
                statement: "Cut padding first, recount.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "75 − 60 = 15 words over initially.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "67 − 60 = 7 still over after the cut.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "The draft must lose 15 words total to reach 60.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) 15 (b) 7 (c) 15",
          },
        },
        {
          id: "oles-u2-wl-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the word-budget method for writing a summary under a limit, step by step.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Budget method",
                statement: "Budget → draft → count → trim.",
              },
            ],
            steps: [
              {
                reasoning:
                  "List the key points and divide the limit among them.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Draft one sentence per point in your own words.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Count the words against the limit.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "If over, cut details and padding — never key points.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "Budget words → draft → count → trim details only.",
          },
        },
        {
          id: "oles-u2-wl-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "When your summary is over the word limit, you should NEVER cut…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "An example" },
              { id: "b", text: "An introduction" },
              { id: "c", text: "A linking word" },
              { id: "d", text: "A key point" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Priority",
                statement: "Key points have priority.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Key points carry the marks; everything else is expendable.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** A key point",
          },
        },
        {
          id: "oles-u2-wl-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "Three key points must share a 90-word limit equally. How many words does each point get?",
          response: {
            type: "numeric",
            parts: [{ label: "words per point", answer: 30 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Word budget",
                statement: "Limit ÷ points.",
              },
            ],
            steps: [
              {
                reasoning: "90 ÷ 3 = 30 words per point.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "30 words",
          },
        },
        {
          id: "oles-u2-wl-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Starting a summary with 'This text is about...' usually…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Wastes precious words" },
              { id: "b", text: "Counts as a key point" },
              { id: "c", text: "Helps the examiner" },
              { id: "d", text: "Is required by examiners" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "No padding",
                statement: "Start with the first main point.",
              },
            ],
            steps: [
              {
                reasoning: "The introduction adds no content, only word count.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(a)** Wastes precious words",
          },
        },
        {
          id: "oles-u2-wl-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Why is keeping all key points more important than hitting the word limit exactly?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Priority",
                statement: "Coverage beats brevity.",
              },
            ],
            steps: [
              {
                reasoning: "A missing key point loses coverage marks.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "A slightly long summary still shows all ideas.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Coverage is marked first — missing a point costs more than a few extra words.",
          },
        },
        {
          id: "oles-u2-wl-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Word-limit technique practice set.",
          parts: [
            {
              label: "a",
              prompt: "What is the first thing to do with the limit?",
              marks: 2,
            },
            { label: "b", prompt: "Name two word wasters.", marks: 2 },
            {
              label: "c",
              prompt: "What do you cut first when over?",
              marks: 2,
            },
            { label: "d", prompt: "Why keep all key points?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Word limit",
                statement: "Budget first; cut details; keep every key point.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Divide the limit by the number of key points.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Correct first step.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning:
                  "Any two: introductions, quotations, examples, repeated linking words.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Two valid wasters.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "Examples and minor details first — never key points.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct priority.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Missing a key point loses coverage marks.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Explains the trade-off.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Connects to marking.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) budget words (b) two wasters (c) cut details (d) coverage beats brevity",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct.",
                part: "a",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or wrong.",
                part: "a",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or wrong.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or wrong.",
                part: "c",
              },
              {
                level: "Level 2",
                marks: "1-3",
                descriptor: "Correct.",
                part: "d",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or wrong.",
                part: "d",
              },
            ],
          },
        },
        {
          id: "oles-u2-wl-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "The word 'concise' describes writing that is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Brief but complete" },
              { id: "b", text: "Full of detail" },
              { id: "c", text: "Repetitive" },
              { id: "d", text: "Very long" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Concise",
                statement: "Brief but complete.",
              },
            ],
            steps: [
              {
                reasoning: "Concise = no wasted words, all key points kept.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Brief but complete",
          },
        },
      ],
    },
    {
      id: "oles-u2-draft",
      title: "Drafting and checking summaries",
      skill:
        "Produce a final summary by drafting and verifying against the text.",
      lesson: {
        sections: [
          {
            heading: "Draft then check",
            body: "Write a rough version covering all key points, then check it against the text: is every point accurate? Is anything added that the text does not say? Is the word count right? Fix errors before finishing.",
          },
          {
            heading: "Accuracy check",
            body: "The most dangerous summary error is adding an idea the text does not contain — a 'helpful' conclusion or opinion. Read your summary sentence by sentence and ask: where in the text does this come from?",
          },
        ],
        keyFormulas: [
          {
            name: "Check",
            statement:
              "Every sentence must trace back to the text — no invented ideas.",
          },
        ],
        workedExample: {
          problem:
            "Draft ends: 'Therefore, cities should build more parks.' The text discussed pollution but never mentioned parks. Problem?",
          solution:
            "This adds a recommendation the text does not make — an opinion. Delete it; the summary must only report the text.",
        },
      },
      questions: [
        {
          id: "oles-u2-dr-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The worst error in a summary is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Adding ideas the text does not contain" },
              { id: "b", text: "Being concise" },
              { id: "c", text: "Using your own words" },
              { id: "d", text: "Covering all points" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Accuracy",
                statement: "No invented content.",
              },
            ],
            steps: [
              {
                reasoning: "Invented ideas break the summary contract.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Adding ideas the text does not contain",
          },
        },
        {
          id: "oles-u2-dr-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What three things should you check in a draft summary?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Checking",
                statement: "Accuracy, coverage, word count.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Accuracy of each point, coverage of all key ideas, and word count.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "All three checks named.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Accuracy against the text; coverage of key points; word count.",
          },
        },
        {
          id: "oles-u2-dr-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how to verify that a summary sentence comes from the text.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Verification",
                statement: "Trace each sentence to the source.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read the summary sentence and ask where it comes from.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Find the matching idea in the text — it must exist there.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Check facts, numbers and names are unchanged.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Delete anything untraceable.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Trace each sentence to a text idea; delete untraceable content.",
          },
        },
        {
          id: "oles-u2-dr-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Drafting and checking review.",
          parts: [
            { label: "a", prompt: "Why draft before finalising?", marks: 2 },
            { label: "b", prompt: "Name two things to check.", marks: 2 },
            {
              label: "c",
              prompt: "How do you spot an invented idea?",
              marks: 2,
            },
            { label: "d", prompt: "Why are opinions banned?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Draft and check",
                statement: "Draft, verify against text, remove opinions.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "A draft lets you fix errors and trim to the word limit before submitting.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Correct reason.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning:
                  "Any two: accuracy, coverage, word count, no copied sentences.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Two valid checks.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "If no sentence in the text supports it, it is invented — delete it.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct test.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "Summaries report the text objectively; opinions are not in the source.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Explains objectivity rule.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Links to marking.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) fix before submit (b) two checks (c) untraceable = invented (d) summaries are objective",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct.",
                part: "a",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or wrong.",
                part: "a",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or wrong.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or wrong.",
                part: "c",
              },
              {
                level: "Level 2",
                marks: "1-3",
                descriptor: "Correct.",
                part: "d",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or wrong.",
                part: "d",
              },
            ],
          },
        },
        {
          id: "oles-u2-dr-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Before finalising a summary, you should check it for…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Nothing at all" },
              { id: "b", text: "Length only" },
              { id: "c", text: "Spelling only" },
              { id: "d", text: "Accuracy, coverage and word count" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Checking",
                statement: "Accuracy, coverage, word count.",
              },
            ],
            steps: [
              {
                reasoning: "All three checks protect the marks.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Accuracy, coverage and word count",
          },
        },
        {
          id: "oles-u2-dr-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "A draft summary has 5 sentences. Checking finds 1 invented opinion, which is deleted. How many sentences remain?",
          response: {
            type: "numeric",
            parts: [{ label: "sentences left", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Checking",
                statement: "Delete untraceable content.",
              },
            ],
            steps: [
              {
                reasoning: "5 − 1 = 4 sentences remain.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "4 sentences",
          },
        },
        {
          id: "oles-u2-dr-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "How do you check whether a summary sentence really comes from the text?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Verification",
                statement: "Trace each sentence to the source.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Find the matching idea in the text — it must exist there.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Delete anything that cannot be traced.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Locate the supporting idea in the text; delete what cannot be traced.",
          },
        },
        {
          id: "oles-u2-dr-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Writing 'The text says...' at the start of every summary sentence is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A useful quotation" },
              { id: "b", text: "Required by examiners" },
              { id: "c", text: "Unnecessary padding" },
              { id: "d", text: "A key point" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "skill", name: "Concise", statement: "No wasted words." },
            ],
            steps: [
              {
                reasoning: "Attribution phrases waste the word budget.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(c)** Unnecessary padding",
          },
        },
        {
          id: "oles-u2-dr-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A 6-sentence draft is checked. Problems found: 1 invented idea and 1 copied sentence. Both are deleted.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) invented sentences", answer: 1 },
              { label: "(b) copied sentences", answer: 1 },
              { label: "(c) sentences remaining", answer: 4 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Checking",
                statement: "Delete invented and copied content.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "One sentence was invented.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "One sentence was copied.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "6 − 2 = 4 sentences remain.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) 1 (b) 1 (c) 4",
          },
        },
        {
          id: "oles-u2-dr-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the 'trace every sentence' method for checking a summary.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Verification",
                statement: "Every sentence must trace to the text.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read each summary sentence and ask where it comes from.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Find the matching idea, number, name or fact in the text.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "If nothing supports it, the sentence is invented or wrong.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Delete or correct untraceable sentences.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Trace each sentence to the text; delete anything untraceable.",
          },
        },
        {
          id: "oles-u2-dr-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The most dangerous error in a summary is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Adding an idea the text does not contain" },
              { id: "b", text: "Using synonyms" },
              { id: "c", text: "Covering all points" },
              { id: "d", text: "Using short sentences" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Accuracy",
                statement: "No invented content.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Invented ideas break the summary contract completely.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Adding an idea the text does not contain",
          },
        },
        {
          id: "oles-u2-dr-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "A 60-word summary draft actually contains 68 words. How many words must be cut to reach the limit?",
          response: {
            type: "numeric",
            parts: [{ label: "words to cut", answer: 8 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Word count",
                statement: "Count and compare with the limit.",
              },
            ],
            steps: [
              {
                reasoning: "Subtract the limit from the count: 68 − 60.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "68 − 60 = 8 words to cut.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "8 words",
          },
        },
        {
          id: "oles-u2-dr-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A sentence in your summary cannot be traced to anything in the text. You should…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Delete it" },
              { id: "b", text: "Move it to the start" },
              { id: "c", text: "Add a citation" },
              { id: "d", text: "Keep it anyway" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Verification",
                statement: "Untraceable = delete.",
              },
            ],
            steps: [
              {
                reasoning: "Only text-supported ideas belong in a summary.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(a)** Delete it",
          },
        },
        {
          id: "oles-u2-dr-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Why must a summary not contain recommendations like 'cities should build more parks'?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Objectivity",
                statement: "Summaries report, not advise.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The recommendation is the writer's opinion, not the text's content.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "It adds an idea the text never states.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "It is an invented opinion — summaries only report what the text says.",
          },
        },
        {
          id: "oles-u2-dr-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Drafting and checking practice set.",
          parts: [
            { label: "a", prompt: "Why draft before finalising?", marks: 2 },
            { label: "b", prompt: "Name two things to check.", marks: 2 },
            {
              label: "c",
              prompt: "How do you spot an invented idea?",
              marks: 2,
            },
            { label: "d", prompt: "Why are opinions banned?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Draft and check",
                statement: "Draft, verify against text, remove opinions.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "A draft lets you fix errors and trim to the limit first.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Correct reason.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning:
                  "Any two: accuracy, coverage, word count, no copied sentences.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Two valid checks.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "If no text sentence supports it, it is invented — delete it.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct test.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "Summaries report the text objectively; opinions are not in the source.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Explains objectivity rule.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Links to marking.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) fix before submit (b) two checks (c) untraceable = invented (d) summaries are objective",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct.",
                part: "a",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or wrong.",
                part: "a",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or wrong.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or wrong.",
                part: "c",
              },
              {
                level: "Level 2",
                marks: "1-3",
                descriptor: "Correct.",
                part: "d",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or wrong.",
                part: "d",
              },
            ],
          },
        },
        {
          id: "oles-u2-dr-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "A 'draft' is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The final copy" },
              { id: "b", text: "A summary of the questions" },
              { id: "c", text: "A plan of questions" },
              {
                id: "d",
                text: "A first version you improve before submitting",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Draft",
                statement: "First version to improve.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Drafts are checked and fixed before the final answer.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** A first version to improve",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "oles-u2-2-3-notes",
      title: "Word limits and checking — notes",
      summary: "Fitting key points into the limit and verifying accuracy.",
      sections: [
        {
          heading: "Word limit",
          body: "Budget words per key point; draft one sentence each; count; cut details first. No introductions or padding.",
        },
        {
          heading: "Checking",
          body: "Trace every sentence to the text. Delete anything invented, any opinion, any copied chunk.",
        },
      ],
    },
  ],
};
