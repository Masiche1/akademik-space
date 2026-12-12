import type { Lesson } from "../../../types.ts";

export const lesson33: Lesson = {
  id: "oles-u3-lesson-3-3",
  code: "3-3",
  title: "Answering directed writing tasks",
  goal: "I CAN plan and complete a directed writing task under exam conditions.",
  standards: ["1120 Writing: task fulfilment"],
  vocabulary: [
    {
      term: "Directed writing",
      definition: "A writing task with a set scenario, reader and purpose.",
    },
    {
      term: "Task fulfilment",
      definition: "Covering every point the question requires.",
    },
    {
      term: "Content points",
      definition: "The specific ideas the examiner expects you to include.",
    },
    {
      term: "Checklist",
      definition: "A list of required points used to verify your answer.",
    },
    {
      term: "Time allocation",
      definition:
        "Deciding how many minutes to spend planning, writing and checking.",
    },
  ],
  concepts: [
    {
      id: "oles-u3-fulfil",
      title: "Covering all content points",
      skill: "Make sure every required point appears in the answer.",
      lesson: {
        sections: [
          {
            heading: "Underline the requirements",
            body: "Directed writing questions list what you must include — a situation, a reader, a purpose, and often bullet points of content. Underline every bullet before writing. Each bullet is a mark.",
          },
          {
            heading: "The checklist habit",
            body: "After drafting, check each bullet against your answer. Missing one content point is an easy mark lost. If the question gives a word count, stay close to it — too short suggests missing content.",
          },
        ],
        keyFormulas: [
          {
            name: "Task fulfilment",
            statement:
              "Every bullet point in the question must appear in your answer.",
          },
        ],
        workedExample: {
          problem:
            "Question: 'Write a letter to your landlord about a broken window. Include: what happened, when, and what you want done.'",
          solution:
            "Checklist: (1) broken window described, (2) when it happened, (3) request for repair. All three must appear.",
        },
      },
      questions: [
        {
          id: "oles-u3-ff-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Task fulfilment means…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Using impressive vocabulary" },
              {
                id: "b",
                text: "Covering every required point in the question",
              },
              { id: "c", text: "Writing the longest answer possible" },
              { id: "d", text: "Ignoring the bullet points" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Task fulfilment",
                statement: "All required points covered.",
              },
            ],
            steps: [
              {
                reasoning: "Every required content point must appear.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Covering every required point",
          },
        },
        {
          id: "oles-u3-ff-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What should you do with the bullet points in a directed writing question?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Bullets",
                statement: "Each bullet is a required content point.",
              },
            ],
            steps: [
              {
                reasoning: "Underline each bullet — each one is a mark.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Verify each appears in the finished answer.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Underline them before writing and check each is covered after.",
          },
        },
        {
          id: "oles-u3-ff-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why writing beautiful language cannot compensate for missing content points.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Content vs style",
                statement: "Marks come first from covering requirements.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Task fulfilment is marked separately from language quality.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "A missing bullet is a lost mark regardless of style.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Style marks are earned on top of complete content.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Content points are marked independently — style cannot replace them.",
          },
        },
        {
          id: "oles-u3-ff-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Task fulfilment review.",
          parts: [
            { label: "a", prompt: "What is task fulfilment?", marks: 2 },
            { label: "b", prompt: "What are content points?", marks: 2 },
            { label: "c", prompt: "How do you use a checklist?", marks: 2 },
            {
              label: "d",
              prompt: "What happens if a bullet is missed?",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Task fulfilment",
                statement: "Cover every required point.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Covering every point the question requires.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Correct definition.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning:
                  "The specific ideas the examiner expects in the answer.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Correct definition.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "List required points, check each against the draft, fix gaps.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct method.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "A missed point loses its mark — an easy avoidable loss.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Explains consequence.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Advises prevention.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) all points covered (b) required ideas (c) check draft (d) lost mark",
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
          id: "oles-u3-ff-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Each bullet point in a directed writing question is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A hint you may ignore" },
              { id: "b", text: "Optional advice" },
              { id: "c", text: "The word limit" },
              { id: "d", text: "A required content point worth a mark" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Content points",
                statement: "Each bullet is a mark.",
              },
            ],
            steps: [
              {
                reasoning: "Bullets list what must be included.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** A required content point",
          },
        },
        {
          id: "oles-u3-ff-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "A directed writing question lists 4 bullet points. How many content points must appear in your answer?",
          response: {
            type: "numeric",
            parts: [{ label: "content points", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Task fulfilment",
                statement: "Every bullet must appear.",
              },
            ],
            steps: [
              {
                reasoning: "Four bullets = four required points.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "4 content points",
          },
        },
        {
          id: "oles-u3-ff-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Besides bullet points, what else should you check in a directed writing question?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Requirements",
                statement: "Reader, purpose, register, word count.",
              },
            ],
            steps: [
              {
                reasoning: "Who the reader is and what the purpose is.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "The register needed and any word count.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "The reader, purpose, register and word count.",
          },
        },
        {
          id: "oles-u3-ff-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A question says 'not more than 120 words'. An answer of 150 words means…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The answer earns extra credit" },
              { id: "b", text: "The limit does not apply" },
              { id: "c", text: "The answer is over the limit and at risk" },
              { id: "d", text: "The answer is fine" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Word count",
                statement: "Stay inside the limit.",
              },
            ],
            steps: [
              {
                reasoning: "150 exceeds 120 — marks are at risk.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(c)** Over the limit and at risk",
          },
        },
        {
          id: "oles-u3-ff-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A directed writing question gives: a situation, a reader, a purpose, 3 bullet points, and a word limit of 100 words.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) bullet points to cover", answer: 3 },
              { label: "(b) named elements besides bullets", answer: 4 },
              { label: "(c) total checklist items", answer: 7 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Checklist",
                statement: "List every requirement.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Three bullet points must be covered.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Situation, reader, purpose, word limit = 4.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "3 + 4 = 7 checklist items.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) 3 (b) 4 (c) 7",
          },
        },
        {
          id: "oles-u3-ff-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why using a checklist prevents lost marks in directed writing.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Checklist",
                statement: "Verify every point is covered.",
              },
            ],
            steps: [
              {
                reasoning: "Each bullet is an easy mark that can be forgotten.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Checking the draft against the list finds gaps.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Fixing gaps before time runs out saves marks.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "The checklist catches missing points before submission — each gap is a lost mark prevented.",
          },
        },
        {
          id: "oles-u3-ff-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Task fulfilment is marked…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only for word count" },
              { id: "b", text: "Separately from language quality" },
              { id: "c", text: "Only if spelling is perfect" },
              { id: "d", text: "Never" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Task fulfilment",
                statement: "Content marks are independent.",
              },
            ],
            steps: [
              {
                reasoning: "Covering points earns marks regardless of style.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Separately from language quality",
          },
        },
        {
          id: "oles-u3-ff-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "Your draft covers 5 of the 6 required content points. How many are missing?",
          response: {
            type: "numeric",
            parts: [{ label: "missing points", answer: 1 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Coverage",
                statement: "All points must appear.",
              },
            ],
            steps: [
              {
                reasoning: "6 − 5 = 1 point missing.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "1 point",
          },
        },
        {
          id: "oles-u3-ff-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A 200-word answer is written for a task limited to 100 words. This suggests…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Perfect task fulfilment" },
              { id: "b", text: "Padding or unfocused writing" },
              { id: "c", text: "A better score" },
              { id: "d", text: "The required length" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Word count",
                statement: "Stay near the limit.",
              },
            ],
            steps: [
              {
                reasoning: "Double the limit suggests padding and lost focus.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(b)** Padding or unfocused writing",
          },
        },
        {
          id: "oles-u3-ff-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "You finish your directed writing answer with five minutes left. What should you do?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Final check",
                statement: "Verify before time ends.",
              },
            ],
            steps: [
              {
                reasoning: "Check every bullet point is covered.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Check register and word count.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Fix any gaps found.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Run the checklist: bullets covered, register right, word count inside limit.",
          },
        },
        {
          id: "oles-u3-ff-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Task fulfilment practice set.",
          parts: [
            { label: "a", prompt: "What is task fulfilment?", marks: 2 },
            { label: "b", prompt: "What are content points?", marks: 2 },
            { label: "c", prompt: "How do you use a checklist?", marks: 2 },
            {
              label: "d",
              prompt: "What happens if a bullet is missed?",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Task fulfilment",
                statement: "Cover every required point.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Covering every point the question requires.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Correct definition.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning:
                  "The specific ideas the examiner expects in the answer.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Correct definition.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "List required points, check each against the draft, fix gaps.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct method.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "A missed point loses its mark — an easy avoidable loss.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Explains consequence.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Advises prevention.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) all points covered (b) required ideas (c) check draft (d) lost mark",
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
          id: "oles-u3-ff-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "'Content points' are…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Grammar rules" },
              { id: "b", text: "The plan only" },
              { id: "c", text: "The specific ideas the examiner expects" },
              { id: "d", text: "Optional extra details" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Content points",
                statement: "Required ideas in the answer.",
              },
            ],
            steps: [
              {
                reasoning: "Content points are what the question demands.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** The specific ideas the examiner expects",
          },
        },
      ],
    },
    {
      id: "oles-u3-planning",
      title: "Planning under time pressure",
      skill: "Plan a directed writing answer quickly before writing.",
      lesson: {
        sections: [
          {
            heading: "The five-minute plan",
            body: "Spend about 5 minutes planning: identify reader, purpose, register, and list the content points as a numbered plan. Decide paragraph structure — one paragraph per main point usually works. This prevents rambling and missing points.",
          },
          {
            heading: "Paragraph plan",
            body: "For a letter: opening paragraph states purpose, middle paragraphs cover content points, final paragraph gives conclusion or request. For a report: one section per topic. Never write without a plan in exams — it costs more time than it saves.",
          },
        ],
        keyFormulas: [
          {
            name: "Plan first",
            statement:
              "Reader + purpose + register + numbered content points + paragraph order.",
          },
        ],
        workedExample: {
          problem:
            "60-minute exam, one 45-minute writing task. How to split time?",
          solution:
            "5 min plan, 30 min write, 10 min check content points, register and word count.",
        },
      },
      questions: [
        {
          id: "oles-u3-pl-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Before writing a directed answer, you should first…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Write the conclusion first" },
              { id: "b", text: "Plan the structure and content points" },
              { id: "c", text: "Start writing immediately" },
              { id: "d", text: "Look up words in a dictionary" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Planning",
                statement: "Plan before writing.",
              },
            ],
            steps: [
              {
                reasoning: "A plan prevents missing points and saves time.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Plan structure and content points",
          },
        },
        {
          id: "oles-u3-pl-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What four things should a quick plan include?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Plan contents",
                statement: "Reader, purpose, register, content points.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Reader, purpose, register and the content points as a numbered list.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "All four included.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "Reader; purpose; register; numbered content points.",
          },
        },
        {
          id: "oles-u3-pl-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why planning saves time in an exam.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Planning benefit",
                statement: "Prevents rewrites and gaps.",
              },
            ],
            steps: [
              {
                reasoning: "A plan stops you repeating or going off-topic.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "It ensures every content point has a place.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "You write faster when the structure is already decided.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Planning prevents gaps and rewrites, so writing is faster and complete.",
          },
        },
        {
          id: "oles-u3-pl-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Planning technique review.",
          parts: [
            { label: "a", prompt: "Why plan first?", marks: 2 },
            { label: "b", prompt: "Name three plan elements.", marks: 2 },
            {
              label: "c",
              prompt: "How should paragraphs be organised?",
              marks: 2,
            },
            { label: "d", prompt: "How to split exam time?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Planning",
                statement: "Plan structure before writing; budget time.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Planning ensures complete coverage and faster writing.",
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
                  "Any three: reader, purpose, register, content points, paragraph order.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Three valid elements.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "One paragraph per main point or section.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct organisation.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "About 5 min plan, most time writing, final minutes checking.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Sensible split.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Includes checking time.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) complete+fast (b) three elements (c) one point per paragraph (d) plan/write/check",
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
          id: "oles-u3-pl-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A quick plan for a directed writing task should take about…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "5 minutes" },
              { id: "b", text: "The whole exam" },
              { id: "c", text: "No time at all" },
              { id: "d", text: "30 minutes" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Planning",
                statement: "About 5 minutes.",
              },
            ],
            steps: [
              {
                reasoning: "Five minutes is enough for a bullet-point plan.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** 5 minutes",
          },
        },
        {
          id: "oles-u3-pl-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "A 45-minute writing task is split as: 5 minutes planning, 30 minutes writing, 10 minutes checking. How many minutes are for checking?",
          response: {
            type: "numeric",
            parts: [{ label: "checking minutes", answer: 10, unit: "min" }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Time allocation",
                statement: "Plan, write, check.",
              },
            ],
            steps: [
              {
                reasoning: "The plan gives 10 minutes for checking.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "10 minutes",
          },
        },
        {
          id: "oles-u3-pl-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Name two things a quick plan should decide.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Plan contents",
                statement: "Reader, purpose, register, points.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Any two: reader, purpose, register, content points, paragraph order.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Both valid plan elements.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "e.g. reader and content points (also: purpose, register, paragraph order).",
          },
        },
        {
          id: "oles-u3-pl-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Using one paragraph per main point helps because…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It is a legal requirement" },
              { id: "b", text: "It shortens the exam" },
              { id: "c", text: "It saves ink" },
              { id: "d", text: "It keeps the ideas clearly organised" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Paragraph plan",
                statement: "One point per paragraph.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Separate paragraphs make coverage obvious to the examiner.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Keeps ideas clearly organised",
          },
        },
        {
          id: "oles-u3-pl-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A 60-minute exam has one 40-minute writing task. Your plan: 5 minutes planning, 25 minutes writing, 10 minutes checking.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) writing minutes", answer: 25, unit: "min" },
              { label: "(b) task minutes total", answer: 40, unit: "min" },
              {
                label: "(c) minutes left for other questions",
                answer: 20,
                unit: "min",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Time allocation",
                statement: "Budget plan, write and check.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "The plan gives 25 minutes for writing.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "5 + 25 + 10 = 40 minutes for the task.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "60 − 40 = 20 minutes for other questions.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) 25 (b) 40 (c) 20",
          },
        },
        {
          id: "oles-u3-pl-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how paragraph planning differs for a letter and for a report.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Paragraph plan",
                statement: "Genre decides the structure.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A letter: opening states purpose, middle covers points, final gives request or conclusion.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "A report: one section per topic in logical order.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Both assign one job per paragraph.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear contrast.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Letters use purpose-opening/middle/closing; reports use one section per topic.",
          },
        },
        {
          id: "oles-u3-pl-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Writing a directed answer without any plan usually leads to…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Finishing faster" },
              { id: "b", text: "Higher marks" },
              { id: "c", text: "Missing points and rewrites" },
              { id: "d", text: "Better register" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "skill", name: "Planning", statement: "Plan first." },
            ],
            steps: [
              {
                reasoning: "No plan means gaps and backtracking.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Missing points and rewrites",
          },
        },
        {
          id: "oles-u3-pl-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "A plan lists 6 content points to be covered by 3 paragraphs. On average, how many points per paragraph?",
          response: {
            type: "numeric",
            parts: [{ label: "points per paragraph", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Paragraph plan",
                statement: "Distribute points across paragraphs.",
              },
            ],
            steps: [
              {
                reasoning: "6 ÷ 3 = 2 points per paragraph.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "2 points",
          },
        },
        {
          id: "oles-u3-pl-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The first paragraph of a formal letter usually…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Lists all examples" },
              { id: "b", text: "Gives the final request" },
              { id: "c", text: "States the purpose of the letter" },
              { id: "d", text: "Says goodbye" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Letter structure",
                statement: "Opening states purpose.",
              },
            ],
            steps: [
              {
                reasoning: "The opening tells the reader why you are writing.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(c)** States the purpose",
          },
        },
        {
          id: "oles-u3-pl-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Why should you decide the register during planning rather than while writing?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Planning",
                statement: "Decide tone early.",
              },
            ],
            steps: [
              {
                reasoning: "Register affects every sentence's wording.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Deciding early avoids mixing formal and informal language.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Register shapes all wording — deciding early keeps the tone consistent.",
          },
        },
        {
          id: "oles-u3-pl-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Planning practice set.",
          parts: [
            { label: "a", prompt: "Why plan first?", marks: 2 },
            { label: "b", prompt: "Name three plan elements.", marks: 2 },
            {
              label: "c",
              prompt: "How should paragraphs be organised?",
              marks: 2,
            },
            { label: "d", prompt: "How to split exam time?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Planning",
                statement: "Plan structure before writing; budget time.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Planning ensures complete coverage and faster writing.",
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
                  "Any three: reader, purpose, register, content points, paragraph order.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Three valid elements.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "One paragraph per main point or section.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct organisation.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "About 5 min plan, most time writing, final minutes checking.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Sensible split.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Includes checking time.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) complete+fast (b) three elements (c) one point per paragraph (d) plan/write/check",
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
          id: "oles-u3-pl-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "Time allocation means…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Writing as fast as possible" },
              { id: "b", text: "Skipping hard questions" },
              { id: "c", text: "Using a timer only" },
              { id: "d", text: "Deciding minutes for plan, write and check" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Time allocation",
                statement: "Minutes per stage.",
              },
            ],
            steps: [
              {
                reasoning:
                  "It budgets time across planning, writing and checking.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Minutes for plan, write, check",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "oles-u3-3-3-notes",
      title: "Directed writing tasks — notes",
      summary: "Cover every point and plan before you write.",
      sections: [
        {
          heading: "Content points",
          body: "Underline every bullet — each is a mark. Check your draft against them before finishing.",
        },
        {
          heading: "Planning",
          body: "5 minutes: reader, purpose, register, numbered points, paragraph order. Then write and check.",
        },
      ],
    },
  ],
};
