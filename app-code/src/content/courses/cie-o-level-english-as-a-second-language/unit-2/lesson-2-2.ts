import type { Lesson } from "../../../types.ts";

export const lesson22: Lesson = {
  id: "oles-u2-lesson-2-2",
  code: "2-2",
  title: "Selecting and organising points",
  goal: "I CAN choose the main points of a text and group them logically.",
  standards: ["1120 Writing: summary selection"],
  vocabulary: [
    {
      term: "Key point",
      definition: "A main idea that must appear in the summary.",
    },
    {
      term: "Hierarchy",
      definition: "The order of importance — most important points first.",
    },
    {
      term: "Group",
      definition: "Points that belong to the same topic or idea.",
    },
    {
      term: "Omit",
      definition: "To leave out — examples and repetition are usually omitted.",
    },
    {
      term: "Sequence",
      definition: "The order in which points appear in your summary.",
    },
  ],
  concepts: [
    {
      id: "oles-u2-select",
      title: "Selecting key points",
      skill:
        "Decide which ideas are main points and which are details to drop.",
      lesson: {
        sections: [
          {
            heading: "What to keep",
            body: "Keep the ideas that appear more than once, the topic sentences of paragraphs, and anything the writer emphasises. Drop examples, statistics used only for illustration, repeated points and personal comments by the writer.",
          },
          {
            heading: "The coverage test",
            body: "A good selection covers the whole text — if the text has three main ideas, the summary must have all three. Missing a whole section loses more marks than including one extra detail.",
          },
        ],
        keyFormulas: [
          {
            name: "Selection",
            statement:
              "Keep repeated/emphasised ideas; drop examples, stats and repetition.",
          },
        ],
        workedExample: {
          problem:
            "A text gives three reasons for learning English: work, travel, study. Two are explained with long examples. Which points go in the summary?",
          solution:
            "The three reasons — work, travel, study — are the key points. The examples explaining each reason are details to omit.",
        },
      },
      questions: [
        {
          id: "oles-u2-sel-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which should usually be omitted from a summary?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The main ideas" },
              { id: "b", text: "Examples and repeated points" },
              { id: "c", text: "The writer's purpose" },
              { id: "d", text: "The topic sentences" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Omission",
                statement: "Examples and repetition are details.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Examples and repeats support but are not main points.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Examples and repeated points",
          },
        },
        {
          id: "oles-u2-sel-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the 'coverage test' for a summary?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Coverage",
                statement: "Summary must cover the whole text.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Every main section of the text must be represented.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Missing a whole section is a serious error.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "The summary must represent every main idea in the text.",
          },
        },
        {
          id: "oles-u2-sel-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how to decide whether a point is a key point or a detail.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Key vs detail",
                statement:
                  "Key points are general; details are specific support.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ask if the point covers a whole paragraph or just one sentence.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Check if it is repeated or emphasised elsewhere.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Details are examples, statistics and explanations of a key point.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Clear decision method.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Whole-paragraph coverage and repetition signal key points; specifics are details.",
          },
        },
        {
          id: "oles-u2-sel-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Selecting points review.",
          parts: [
            { label: "a", prompt: "What is a key point?", marks: 2 },
            { label: "b", prompt: "Name two things to omit.", marks: 2 },
            { label: "c", prompt: "What signals a key point?", marks: 2 },
            { label: "d", prompt: "Why is coverage important?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Selection",
                statement: "Keep general repeated ideas; cover the whole text.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "A main idea that must appear in the summary.",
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
                  "Any two: examples, statistics, repetition, minor details.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Two valid omissions.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "Repetition, emphasis, or being a paragraph topic sentence.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct signals.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "A summary missing a whole section is incomplete and loses many marks.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Explains the consequence.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Links coverage to marking.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) main idea (b) two omissions (c) repetition/emphasis (d) incomplete = lost marks",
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
                descriptor: "Two valid omissions.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Fewer than two.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct signals.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or wrong.",
                part: "c",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Consequence explained.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial explanation.",
                part: "d",
              },
            ],
          },
        },
        {
          id: "oles-u2-sel-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which point should be KEPT in a summary?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A personal comment by the writer" },
              { id: "b", text: "A minor example" },
              { id: "c", text: "A statistic used only once" },
              { id: "d", text: "The writer's repeated main point" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Selection",
                statement: "Keep repeated and emphasised ideas.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Repetition signals a key point; the others are details.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** The repeated main point",
          },
        },
        {
          id: "oles-u2-sel-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "A text contains 5 ideas, of which 2 are examples. How many key points remain?",
          response: {
            type: "numeric",
            parts: [{ label: "key points", answer: 3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Selection",
                statement: "Drop examples, keep main ideas.",
              },
            ],
            steps: [
              { reasoning: "5 − 2 = 3 key points.", marks: 1, markCode: "AO2" },
            ],
            finalAnswer: "3 key points",
          },
        },
        {
          id: "oles-u2-sel-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why should statistics that are used only for illustration be dropped from a summary?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Omission",
                statement: "Illustrative statistics are details.",
              },
            ],
            steps: [
              {
                reasoning: "They support a point but are not the point itself.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Keeping them wastes the limited word space.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "They are details — dropping them saves words for key points.",
          },
        },
        {
          id: "oles-u2-sel-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A point repeated three times in a text is likely…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A minor detail" },
              { id: "b", text: "A key point" },
              { id: "c", text: "An error" },
              { id: "d", text: "The title" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Repetition signal",
                statement: "Repeated = important.",
              },
            ],
            steps: [
              {
                reasoning: "Writers repeat what matters most.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** A key point",
          },
        },
        {
          id: "oles-u2-sel-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A text has 4 paragraphs: an introduction with 1 main idea, two body paragraphs with 2 ideas each, and a conclusion that repeats the introduction's idea.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) paragraphs", answer: 4 },
              { label: "(b) distinct main ideas", answer: 5 },
              { label: "(c) ideas to omit as repetition", answer: 1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Coverage",
                statement: "Count distinct ideas; repetition is dropped.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Introduction + two body + conclusion = 4 paragraphs.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "1 + 2 + 2 = 5 distinct main ideas.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "The conclusion repeats one idea = 1 omission.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) 4 (b) 5 (c) 1",
          },
        },
        {
          id: "oles-u2-sel-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the 'coverage test' using an example.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Coverage test",
                statement: "Every main section must appear.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A text about school canteens has prices, food quality and opening hours.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "The summary must include all three ideas.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Leaving out opening hours loses coverage marks.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Example applied correctly.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Every main section must be represented — e.g. prices, quality and hours all appear.",
          },
        },
        {
          id: "oles-u2-sel-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A topic sentence usually signals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A quotation" },
              { id: "b", text: "An example" },
              { id: "c", text: "Only a transition" },
              { id: "d", text: "A key point" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Topic sentence",
                statement: "States the paragraph's main idea.",
              },
            ],
            steps: [
              {
                reasoning: "Topic sentences carry key points.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** A key point",
          },
        },
        {
          id: "oles-u2-sel-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "A summary covers 3 of the 4 main sections of a text. How many sections are missing?",
          response: {
            type: "numeric",
            parts: [{ label: "missing sections", answer: 1 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Coverage",
                statement: "All sections must be covered.",
              },
            ],
            steps: [
              {
                reasoning: "4 − 3 = 1 section missing.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "1 section",
          },
        },
        {
          id: "oles-u2-sel-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which detail should be omitted from a summary?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A topic sentence" },
              { id: "b", text: "A repeated point" },
              { id: "c", text: "An example used only once" },
              { id: "d", text: "A main idea" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Omission",
                statement: "Single examples are details.",
              },
            ],
            steps: [
              {
                reasoning: "One-off examples support but are not key points.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(c)** An example used only once",
          },
        },
        {
          id: "oles-u2-sel-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Why is including one extra detail less harmful than missing a whole key point?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Coverage vs detail",
                statement: "Coverage is marked first.",
              },
            ],
            steps: [
              {
                reasoning:
                  "An extra detail costs little; it is still true and relevant.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "A missing key point breaks coverage of the whole text.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear comparison.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Coverage matters more — a missing key point loses far more marks.",
          },
        },
        {
          id: "oles-u2-sel-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Selecting points practice set.",
          parts: [
            { label: "a", prompt: "Define a key point.", marks: 2 },
            { label: "b", prompt: "Name two things to omit.", marks: 2 },
            { label: "c", prompt: "What signals a key point?", marks: 2 },
            { label: "d", prompt: "Why is coverage important?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Selection",
                statement: "Keep general repeated ideas; cover the whole text.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "A main idea that must appear in the summary.",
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
                  "Any two: examples, statistics, repetition, minor details.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Two valid omissions.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "Repetition, emphasis, or being a paragraph topic sentence.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct signals.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "Missing a whole section makes the summary incomplete.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Explains the consequence.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Links coverage to marking.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) main idea (b) two omissions (c) repetition/emphasis (d) incomplete = lost marks",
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
                descriptor: "Fewer than two.",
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
                level: "Level 3",
                marks: "2-3",
                descriptor: "Consequence explained.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial explanation.",
                part: "d",
              },
            ],
          },
        },
        {
          id: "oles-u2-sel-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "The 'hierarchy' of points in a text means…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sentence length" },
              { id: "b", text: "Paragraph count" },
              { id: "c", text: "Their order of importance" },
              { id: "d", text: "Alphabetical order" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Hierarchy",
                statement: "Order of importance.",
              },
            ],
            steps: [
              {
                reasoning: "Hierarchy ranks ideas by importance.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Order of importance",
          },
        },
      ],
    },
    {
      id: "oles-u2-organise",
      title: "Organising summary points",
      skill: "Group and sequence selected points for a coherent summary.",
      lesson: {
        sections: [
          {
            heading: "Grouping ideas",
            body: "Points on the same topic belong together. If a text gives causes and effects, keep causes with their effects. If it lists problems then solutions, keep each problem with its solution.",
          },
          {
            heading: "Ordering",
            body: "Usually follow the text's own order — it is the safest. If grouping, put the most important group first. Within a group, keep a logical order: general statement before specific support.",
          },
        ],
        keyFormulas: [
          {
            name: "Organisation",
            statement:
              "Group related points; follow text order unless grouping helps.",
          },
        ],
        workedExample: {
          problem:
            "Selected points: (1) city has too many cars, (2) buses are old, (3) cycling lanes help, (4) car pollution harms health. How to group?",
          solution:
            "Problem group: too many cars + pollution harms health. Solution group: new buses + cycling lanes. Order: problem first, then solutions.",
        },
      },
      questions: [
        {
          id: "oles-u2-org-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "When organising a summary, points on the same topic should be…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Grouped together" },
              { id: "b", text: "Put in alphabetical order" },
              { id: "c", text: "Spread randomly" },
              { id: "d", text: "Repeated twice" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Grouping",
                statement: "Related points belong together.",
              },
            ],
            steps: [
              {
                reasoning: "Grouping keeps ideas coherent.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Grouped together",
          },
        },
        {
          id: "oles-u2-org-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the safest order for summary points?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Order",
                statement: "Follow the text's order.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Following the text's own order is safest and coherent.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Alternative: most important group first.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "The text's own order, or most important points first.",
          },
        },
        {
          id: "oles-u2-org-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a jumbled summary loses marks even if all points are correct.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Coherence",
                statement: "Order affects readability and marking.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A summary must read as one coherent piece of writing.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Random order confuses the examiner and breaks logical links.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Grouping related ideas shows you understood the text's structure.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Coherence and logical grouping are marked, not just point coverage.",
          },
        },
        {
          id: "oles-u2-org-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Organising points review.",
          parts: [
            { label: "a", prompt: "Why group related points?", marks: 2 },
            { label: "b", prompt: "Name two safe ordering methods.", marks: 2 },
            {
              label: "c",
              prompt: "What should come first in a problem-solution text?",
              marks: 2,
            },
            { label: "d", prompt: "How does order affect marks?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Organisation",
                statement: "Group related ideas; order logically.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Grouping keeps related ideas together for coherence.",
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
                reasoning: "Text order, or most important group first.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Two valid methods.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "The problems first, then the solutions.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Correct order.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "Illogical order reduces coherence marks even if points are right.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Explains marking impact.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Connects order to quality.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) coherence (b) two orders (c) problems first (d) order affects coherence marks",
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
                descriptor: "Two valid methods.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Fewer than two.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct order.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Wrong order.",
                part: "c",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Marking impact explained.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial explanation.",
                part: "d",
              },
            ],
          },
        },
        {
          id: "oles-u2-org-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In a text about causes and effects, a good summary should…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "List all causes then all effects randomly" },
              { id: "b", text: "Keep each cause with its effect" },
              { id: "c", text: "Omit the effects" },
              { id: "d", text: "Reverse the text's order" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Grouping",
                statement: "Related points belong together.",
              },
            ],
            steps: [
              {
                reasoning: "Cause-effect pairs stay linked for coherence.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Keep each cause with its effect",
          },
        },
        {
          id: "oles-u2-org-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "A text lists 3 problems and then 2 solutions. Following the text's order, how many problems should appear before the first solution?",
          response: {
            type: "numeric",
            parts: [{ label: "problems first", answer: 3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Ordering",
                statement: "Follow the text's order.",
              },
            ],
            steps: [
              {
                reasoning: "All 3 problems come before the 2 solutions.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "3 problems",
          },
        },
        {
          id: "oles-u2-org-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is following the text's own order called the 'safest' choice?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Text order",
                statement: "The writer's order is already logical.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The original order already reflects the writer's logic.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Reordering risks breaking links between ideas.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "It preserves the writer's logical sequence with no risk of error.",
          },
        },
        {
          id: "oles-u2-org-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "If you group summary points, which group should come first?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The alphabetical group" },
              { id: "b", text: "The longest group" },
              { id: "c", text: "The last group in the text" },
              { id: "d", text: "The most important group" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Ordering",
                statement: "Most important first.",
              },
            ],
            steps: [
              {
                reasoning: "Importance ranking puts the key group first.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** The most important group",
          },
        },
        {
          id: "oles-u2-org-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A summary plan has 5 selected points: 2 about problems, 2 about solutions, and 1 conclusion.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) total points", answer: 5 },
              { label: "(b) points before the conclusion", answer: 4 },
              { label: "(c) logical groups", answer: 3 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Organisation",
                statement: "Group related points; order logically.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "2 + 2 + 1 = 5 points.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning:
                  "Problems and solutions come before the conclusion: 4.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning:
                  "Problem group, solution group, conclusion = 3 groups.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) 5 (b) 4 (c) 3",
          },
        },
        {
          id: "oles-u2-org-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how to organise a summary of a problem-solution text.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Organisation",
                statement: "Group problems with solutions; order logically.",
              },
            ],
            steps: [
              {
                reasoning: "Group each problem with its matching solution.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Present problems first, then solutions — the text's order.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Within each pair, state problem before solution.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear method.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Group problem-solution pairs; problems first, each followed by its solution.",
          },
        },
        {
          id: "oles-u2-org-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Within a group of points, a general statement should come…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Before its specific support" },
              { id: "b", text: "After all the details" },
              { id: "c", text: "At the very end" },
              { id: "d", text: "In a random position" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Order",
                statement: "General before specific.",
              },
            ],
            steps: [
              {
                reasoning:
                  "General statements introduce the specifics that follow.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Before its specific support",
          },
        },
        {
          id: "oles-u2-org-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "A text presents ideas in the order A, B, C. A summary that follows the text's order makes how many ordering changes?",
          response: {
            type: "numeric",
            parts: [{ label: "changes", answer: 0 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Text order",
                statement: "Text order needs no changes.",
              },
            ],
            steps: [
              {
                reasoning: "Following the original order means zero changes.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "0 changes",
          },
        },
        {
          id: "oles-u2-org-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A summary jumps randomly between unrelated topics. The main problem is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Poor organisation and coherence" },
              { id: "b", text: "A missing title" },
              { id: "c", text: "The wrong tense" },
              { id: "d", text: "Too many words" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Coherence",
                statement: "Order affects readability.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Random order destroys coherence even if points are correct.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(a)** Poor organisation and coherence",
          },
        },
        {
          id: "oles-u2-org-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Why does grouping related points show that you understood the text?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Grouping",
                statement: "Grouping reflects the text's structure.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Grouping mirrors how the writer organised the ideas.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "It proves you saw which ideas belonged together.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Grouping reflects the text's own structure, showing real understanding.",
          },
        },
        {
          id: "oles-u2-org-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Organising points practice set.",
          parts: [
            { label: "a", prompt: "Why group related points?", marks: 2 },
            { label: "b", prompt: "Name two safe ordering methods.", marks: 2 },
            {
              label: "c",
              prompt: "What comes first in a problem-solution text?",
              marks: 2,
            },
            { label: "d", prompt: "How does order affect marks?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Organisation",
                statement: "Group related ideas; order logically.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Grouping keeps related ideas together for coherence.",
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
                reasoning: "Text order, or most important group first.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Two valid methods.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "The problems first, then the solutions.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Correct order.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "Illogical order reduces coherence marks even if points are right.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Explains marking impact.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Connects order to quality.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) coherence (b) two orders (c) problems first (d) order affects coherence marks",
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
                descriptor: "Fewer than two.",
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
                descriptor: "Wrong order.",
                part: "c",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Marking impact explained.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial explanation.",
                part: "d",
              },
            ],
          },
        },
        {
          id: "oles-u2-org-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "The best default order for summary points is usually…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Random order" },
              { id: "b", text: "The text's own order" },
              { id: "c", text: "Alphabetical order" },
              { id: "d", text: "Reverse order" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Order",
                statement: "Text order is safest.",
              },
            ],
            steps: [
              {
                reasoning: "The original sequence is already logical.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** The text's own order",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "oles-u2-2-2-notes",
      title: "Selecting and organising — notes",
      summary: "Choosing key points and ordering them coherently.",
      sections: [
        {
          heading: "Selection",
          body: "Keep repeated and emphasised ideas; drop examples, statistics and repetition. Check every main section is covered.",
        },
        {
          heading: "Organisation",
          body: "Group related points; follow the text's order or put the most important group first.",
        },
      ],
    },
  ],
};
