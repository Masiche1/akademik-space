import type { Lesson } from "../../../types.ts";

export const lesson82: Lesson = {
  id: "cile-u8-lesson-8-2",
  code: "8-2",
  title: "Punctuation for clarity and effect",
  goal: "I CAN use punctuation accurately to control meaning, pace and emphasis in writing.",
  standards: ["0861 Grammar: punctuation"],
  vocabulary: [
    {
      term: "Comma",
      definition:
        "Marks a pause or separates items — lists, clauses, direct address.",
    },
    {
      term: "Colon",
      definition:
        "Introduces a list, explanation or quotation — 'as follows:'.",
    },
    {
      term: "Semicolon",
      definition:
        "Joins two closely related independent clauses — stronger than a comma.",
    },
    {
      term: "Apostrophe",
      definition:
        "Shows possession ('the dog's bone') or contraction ('don't').",
    },
    {
      term: "Dash",
      definition:
        "Indicates interruption, aside or dramatic pause — 'the answer — when it came — was surprising.'",
    },
    {
      term: "Ellipsis",
      definition:
        "Three dots indicating omission or trailing off — 'I don't know... maybe.'",
    },
  ],
  concepts: [
    {
      id: "cile-u8-punctuation-basics",
      title: "Core punctuation",
      skill:
        "Use commas, colons, semicolons and apostrophes correctly for clarity and meaning.",
      lesson: {
        sections: [
          {
            heading: "Commas",
            body: "- **Lists**: 'apples, oranges, and bananas'\n- **Clauses**: 'Because it rained, we stayed in.'\n- **Direct address**: 'Sam, please sit down.'\n- **Parenthetical**: 'The book, which was old, fell apart.'",
          },
          {
            heading: "Colons and semicolons",
            body: "- **Colon**: introduces — 'She bought three things: bread, milk, eggs.' or 'The result was clear: we had won.'\n- **Semicolon**: joins related independent clauses — 'The rain stopped; the sun came out.' Stronger than a comma, weaker than a full stop.",
          },
          {
            heading: "Apostrophes",
            body: "- **Possession**: 'the dog's bone' (singular), 'the dogs' bones' (plural).\n- **Contraction**: 'don't', 'it's' (= it is), 'they're' (= they are).\n- **Common error**: 'its' (possessive) vs 'it's' (contraction) — no apostrophe for possession.",
          },
        ],
        keyFormulas: [
          {
            name: "Punctuation functions",
            statement:
              "Comma = pause/separate. Colon = introduce. Semicolon = join related clauses. Apostrophe = possession/contraction.",
          },
        ],
        workedExample: {
          problem: "Punctuate: 'She bought apples oranges and bananas.'",
          solution:
            "'She bought apples, oranges, and bananas.' — commas separate list items.",
        },
      },
      questions: [
        {
          id: "cile-u8-punct-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which punctuation mark introduces a list?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Comma" },
              { id: "b", text: "Colon" },
              { id: "c", text: "Apostrophe" },
              { id: "d", text: "Semicolon" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Colon",
                statement: "Introduces lists, explanations, quotations.",
              },
            ],
            steps: [
              {
                reasoning: "Colon introduces what follows.",
                working: "\\text{colon}",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Colon",
            commonErrors: [
              "Choosing comma — commas separate items but don't introduce the list.",
            ],
          },
        },
        {
          id: "cile-u8-punct-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Punctuate correctly: 'The rain stopped the sun came out.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Semicolon",
                statement: "Joins two closely related independent clauses.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Two independent clauses — need stronger punctuation than comma.",
                working: "\\text{two clauses}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "'The rain stopped; the sun came out.' — semicolon joins them.",
                working: "\\text{semicolon}",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "'The rain stopped; the sun came out.'",
            commonErrors: [
              "Using comma splice — 'The rain stopped, the sun came out' is incorrect.",
            ],
          },
        },
        {
          id: "cile-u8-punct-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Correct the apostrophe errors: 'The dogs bone is its favorite toy. Its' a big dog.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Apostrophes",
                statement:
                  "Possession vs contraction: 'its' (possessive) vs 'it's' (it is).",
              },
            ],
            steps: [
              {
                reasoning:
                  "Error 1: 'dogs' should be 'dog's' (singular possessive).",
                working: "\\text{dog's}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Error 2: 'its' (possessive) correct; 'Its' at start is wrong.",
                working: "\\text{its}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Error 3: 'Its' should be 'It's' (it is).",
                working: "\\text{it's}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Corrected version provided.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'The dog's bone is its favourite toy. It's a big dog.'",
            commonErrors: [
              "Confusing 'its' and 'it's' — remember: 'it's' always means 'it is'.",
            ],
          },
        },
        {
          id: "cile-u8-punct-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are punctuating a complex sentence for clarity.",
          parts: [
            {
              label: "a",
              prompt: "Write a sentence using a comma for a list.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Write a sentence using a colon to introduce an explanation.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Write a sentence using a semicolon to join two clauses.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Explain when to use a semicolon vs a full stop.",
              marks: 2,
            },
            {
              label: "e",
              prompt: "Write a sentence using an apostrophe correctly.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Punctuation functions",
                statement:
                  "Each mark has a specific function — use the right one for the relationship.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Comma list correct.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Colon introduces explanation correctly.",
                working: "\\text{colon}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Sentence is grammatically complete.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Semicolon joins independent clauses correctly.",
                working: "\\text{semicolon}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Both clauses are independent.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "Semicolon = closely related; full stop = separate thoughts.",
                working: "\\text{related vs separate}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Explanation clear.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "e",
                reasoning:
                  "Apostrophe used correctly (possession or contraction).",
                working: "\\text{apostrophe}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "e",
                reasoning: "Usage is correct.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) comma list (b) colon introduction (c) semicolon join (d) semicolon vs full stop explained (e) correct apostrophe",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct punctuation usage.",
                part: "b",
              },
              { level: "Level 1", marks: "0", descriptor: "Wrong.", part: "b" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct semicolon.",
                part: "c",
              },
              { level: "Level 1", marks: "0", descriptor: "Wrong.", part: "c" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Clear explanation.",
                part: "d",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "d" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct apostrophe.",
                part: "e",
              },
              { level: "Level 1", marks: "0", descriptor: "Wrong.", part: "e" },
            ],
            commonErrors: [
              "In (d) saying 'semicolon is stronger' without explaining when each is appropriate.",
            ],
          },
        },
        {
          id: "cile-u8-punct-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is the correct plural possessive?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The dog's bone" },
              { id: "b", text: "The dogs's bones" },
              { id: "c", text: "The dogs' bones" },
              { id: "d", text: "The dogs bone" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Plural possession",
                statement:
                  "Plural nouns ending in -s take apostrophe after the s.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Dogs' is already plural — apostrophe goes after: dogs'.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** The dogs' bones",
            commonErrors: [
              "Choosing (c) — 'dogs's' is incorrect; plural -s takes apostrophe only.",
            ],
          },
        },
        {
          id: "cile-u8-punct-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain the difference between 'its' and 'it's'.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "its vs it's",
                statement:
                  "'Its' = possessive (no apostrophe); 'it's' = 'it is' (contraction).",
              },
            ],
            steps: [
              {
                reasoning: "'Its' shows possession: 'The dog wagged its tail.'",
                working: "\\text{possessive}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "'It's' is always 'it is': 'It's raining.' — test by expanding.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'Its' (no apostrophe) shows possession — 'the cat licked its paw'; 'it's' (apostrophe) is always the contraction 'it is' — test by expanding to 'it is'.",
            commonErrors: [
              "Using apostrophe for possession — 'its' never takes one.",
            ],
          },
        },
        {
          id: "cile-u8-punct-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many commas does this list need? 'She bought bread milk eggs and cheese.'",
          response: {
            type: "numeric",
            parts: [{ label: "Commas needed", answer: 3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "List commas",
                statement:
                  "n items need n-1 separating commas (plus optional Oxford comma).",
              },
            ],
            steps: [
              {
                reasoning:
                  "4 items need 3 commas: 'bread, milk, eggs, and cheese.'",
                working: "3",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "3",
            commonErrors: [
              "Answering 4 — commas separate items, they don't follow the last one (except Oxford comma).",
            ],
          },
        },
        {
          id: "cile-u8-punct-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "When is a semicolon the correct choice?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "After 'because'" },
              { id: "b", text: "In a simple list" },
              {
                id: "c",
                text: "Joining two closely related independent clauses",
              },
              { id: "d", text: "Before a list" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Semicolon",
                statement:
                  "Semicolons join related independent clauses — stronger than comma, weaker than full stop.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'The rain stopped; the sun came out' — two complete clauses, closely related.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(c)** Joining two closely related independent clauses",
            commonErrors: ["Using it before a list — that is a colon's job."],
          },
        },
        {
          id: "cile-u8-punct-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Fix the comma splice: 'The rain stopped, the sun came out.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Comma splice",
                statement: "A comma alone cannot join two independent clauses.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Identify the problem: two independent clauses joined by only a comma.",
                working: "\\text{splice}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix A: full stop — 'The rain stopped. The sun came out.'",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix B: semicolon — 'The rain stopped; the sun came out.'",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix C: comma + conjunction — 'The rain stopped, and the sun came out.'",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'The rain stopped. The sun came out.' / 'The rain stopped; the sun came out.' / 'The rain stopped, and the sun came out.' — never a bare comma.",
            commonErrors: [
              "Keeping the comma — a comma splice is still incorrect.",
            ],
          },
        },
        {
          id: "cile-u8-punct-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many apostrophes appear in 'The dogs' bones' and 'it's' combined?",
          response: {
            type: "numeric",
            parts: [{ label: "Apostrophes", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Apostrophe counting",
                statement: "Count each apostrophe mark.",
              },
            ],
            steps: [
              {
                reasoning: "'Dogs'' has one; 'it's' has one — total 2.",
                working: "1+1=2",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "2",
            commonErrors: [
              "Counting 'dogs' bones' as zero — the apostrophe after 'dogs' counts.",
            ],
          },
        },
        {
          id: "cile-u8-punct-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which punctuation mark introduces an explanation or quotation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Comma" },
              { id: "b", text: "Apostrophe" },
              { id: "c", text: "Colon" },
              { id: "d", text: "Ellipsis" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Colon function",
                statement:
                  "Colon introduces — lists, explanations, quotations.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'The result was clear: we had won.' — colon introduces the explanation.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Colon",
            commonErrors: [
              "Choosing comma — commas separate, colons introduce.",
            ],
          },
        },
        {
          id: "cile-u8-punct-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "List the four main uses of the comma.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Comma uses",
                statement:
                  "Lists, clauses, direct address, parenthetical information.",
              },
            ],
            steps: [
              {
                reasoning: "Lists: 'apples, oranges, and bananas'.",
                working: "\\text{lists}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Clauses: 'Because it rained, we stayed in.'",
                working: "\\text{clauses}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Direct address: 'Sam, please sit down.'",
                working: "\\text{address}",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Lists ('apples, oranges'), clause boundaries ('Because it rained, we stayed in'), direct address ('Sam, sit down'), and parenthetical information ('The book, which was old, fell apart').",
            commonErrors: [
              "Listing only one or two uses — commas have several distinct functions.",
            ],
          },
        },
        {
          id: "cile-u8-punct-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "How many commas does this sentence need? 'For breakfast she ate toast eggs and orange juice.'",
          response: {
            type: "numeric",
            parts: [{ label: "Commas needed", answer: 3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "List commas",
                statement: "Four list items need three separating commas.",
              },
            ],
            steps: [
              {
                reasoning: "toast, eggs, and orange juice — 3 commas.",
                working: "3",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "3",
            commonErrors: [
              "Missing the comma after 'toast' — every item boundary needs one.",
            ],
          },
        },
        {
          id: "cile-u8-punct-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which sentence uses 'its' correctly?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It's tail wagged." },
              { id: "b", text: "Its raining." },
              { id: "c", text: "The dog wagged its tail." },
              { id: "d", text: "The dog wagged it's tail." },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "its vs it's",
                statement:
                  "Possessive 'its' takes no apostrophe; 'it's' = 'it is'.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Its tail' is possession — no apostrophe. 'It's' would mean 'it is'.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** The dog wagged its tail.",
            commonErrors: [
              "Choosing (b) — 'it's tail' would mean 'it is tail', which is wrong.",
            ],
          },
        },
        {
          id: "cile-u8-punct-q15",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "Punctuate this passage fully: 'sam bought apples oranges and bananas its a shame its not raining'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Full punctuation",
                statement:
                  "Apply list commas, apostrophes and capitalisation correctly.",
              },
            ],
            steps: [
              {
                reasoning: "Capitalise 'Sam' and sentence starts.",
                working: "\\text{caps}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "List commas: 'apples, oranges, and bananas'.",
                working: "\\text{list}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "'Its' (possessive) or rewrite to avoid ambiguity: 'it is a shame'.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Second 'its' = 'it is' → 'it's' or restructure.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Result: 'Sam bought apples, oranges, and bananas. It's a shame it's not raining.'",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'Sam bought apples, oranges, and bananas. It's a shame it's not raining.' — capitals, list commas, correct its/it's.",
            commonErrors: [
              "Writing 'its a shame' — 'its' without apostrophe is possessive; the contraction needs 'it's'.",
            ],
          },
        },
        {
          id: "cile-u8-punct-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are proofreading a passage for core punctuation errors (commas, colons, semicolons, apostrophes).",
          parts: [
            {
              label: "a",
              prompt:
                "Punctuate: 'She bought bread milk eggs and cheese' with correct list punctuation.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Choose and apply: comma, semicolon or colon for 'The result was clear we had won.'",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Correct the apostrophe errors in 'The dogs bone is it's favourite.'",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Explain the rule you applied in each case.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Core punctuation",
                statement:
                  "Lists=commas, join=semicolon, introduce=colon, possession/contraction=apostrophe.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Three commas correctly placed in the list.",
                working: "\\text{commas}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Oxford comma or standard list form accepted.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Colon correctly introduces the explanation.",
                working: "\\text{colon}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning:
                  "Justification for colon over comma/semicolon given.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "'dogs'' or 'dogs\' bone' possessive corrected.",
                working: "\\text{apostrophe}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "'it's' contraction handled correctly.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "List rule explained.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Introduction rule explained.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Apostrophe rules explained.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) correct list commas (b) colon chosen+justified (c) apostrophes fixed (d) all three rules explained",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct list punctuation.",
                part: "a",
              },
              { level: "Level 1", marks: "0", descriptor: "Wrong.", part: "a" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct colon + justification.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Wrong mark.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Apostrophes corrected.",
                part: "c",
              },
              { level: "Level 1", marks: "0", descriptor: "Wrong.", part: "c" },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "All rules explained.",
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
              "In (b) choosing a comma — 'The result was clear, we had won' is a splice.",
            ],
          },
        },
      ],
    },
    {
      id: "cile-u8-punctuation-style",
      title: "Punctuation for effect",
      skill:
        "Use punctuation deliberately — dashes, ellipses, exclamation marks — to control pace and emphasis.",
      lesson: {
        sections: [
          {
            heading: "Effect punctuation",
            body: "- **Dash**: interruption or aside — 'The answer — when it finally came — surprised everyone.'\n- **Ellipsis**: trailing off, hesitation, omission — 'I don't know... maybe later.'\n- **Exclamation**: strong emotion — use sparingly; overuse weakens impact.\n- **Question mark**: direct questions only — rhetorical questions still take '?'.",
          },
          {
            heading: "Pacing through punctuation",
            body: "- **Full stops**: decisive, final — 'She stopped.'\n- **Commas**: slight pause — 'She stopped, looked back.'\n- **Semicolons**: balanced pause — 'She stopped; the room was silent.'\n- **Dashes**: dramatic interruption — 'She stopped — then ran.'\n- **Ellipses**: uncertain, trailing — 'She stopped... and didn't move.'",
          },
          {
            heading: "Overuse warnings",
            body: "Exclamation marks and ellipses lose power when overused. One '!' in a paragraph is emphasis; five is noise. Same for '...' — use only for genuine trailing or omission.",
          },
        ],
        keyFormulas: [
          {
            name: "Punctuation = pace",
            statement:
              "Full stop (decisive) → comma (slight pause) → semicolon (balanced) → dash (interruption) → ellipsis (trailing).",
          },
        ],
        workedExample: {
          problem:
            "Make this dramatic: 'The door opened and a stranger walked in.'",
          solution:
            "'The door opened — and a stranger walked in.' — the dash creates a dramatic pause before the reveal.",
        },
      },
      questions: [
        {
          id: "cile-u8-style-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which punctuation creates a dramatic interruption or aside?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Colon" },
              { id: "b", text: "Full stop" },
              { id: "c", text: "Comma" },
              { id: "d", text: "Dash" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Dash",
                statement: "Indicates interruption, aside or dramatic pause.",
              },
            ],
            steps: [
              {
                reasoning: "Dash creates the strongest pause/interruption.",
                working: "\\text{dash}",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Dash",
            commonErrors: ["Choosing comma — commas are lighter pauses."],
          },
        },
        {
          id: "cile-u8-style-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why overusing exclamation marks weakens writing.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Exclamation overuse",
                statement:
                  "Emphasis requires contrast — if everything is emphatic, nothing is.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Exclamation marks lose impact when used constantly — they become noise.",
                working: "\\text{diluted}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Effective emphasis needs restraint — one '!' among full stops stands out.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Exclamation marks lose power through overuse — if everything is emphatic, nothing is. Effective emphasis requires restraint so that genuine emotion stands out.",
            commonErrors: [
              "Saying 'it is unprofessional' — the issue is rhetorical impact, not formality.",
            ],
          },
        },
        {
          id: "cile-u8-style-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Rewrite this flat sentence with punctuation for dramatic effect: 'The results came in and we had won.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Punctuation for effect",
                statement:
                  "Dashes, ellipses and strategic full stops control drama.",
              },
            ],
            steps: [
              {
                reasoning: "Problem: flat delivery — no drama.",
                working: "\\text{flat}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix: add pause before reveal — 'The results came in — and we had won.'",
                working: "\\text{dash}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Alternative: ellipsis for suspense — 'The results came in... we had won.'",
                working: "\\text{ellipsis}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Result: dramatic impact.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'The results came in — and we had won.' or 'The results came in... we had won.' — dash or ellipsis creates suspense before the reveal.",
            commonErrors: [
              "Adding exclamation marks — punctuation for drama is about pauses, not volume.",
            ],
          },
        },
        {
          id: "cile-u8-style-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are punctuating a dramatic narrative passage.",
          parts: [
            {
              label: "a",
              prompt: "Write a sentence using a dash for interruption.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Write a sentence using an ellipsis for hesitation.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Write a sentence using a colon for revelation.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain how punctuation controls pace in your three sentences.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Punctuation for effect",
                statement:
                  "Each mark controls a different pause — interruption, hesitation, revelation.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Dash used correctly for interruption/aside.",
                working: "\\text{dash}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Sentence is grammatical.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Ellipsis used for hesitation/trailing.",
                working: "\\text{ellipsis}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Sentence is grammatical.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Colon introduces revelation/explanation correctly.",
                working: "\\text{colon}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Sentence is grammatical.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Pace effects explained accurately.",
                working: "\\text{pace}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Links to dramatic effect.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Clear analysis.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) dash interruption (b) ellipsis hesitation (c) colon revelation (d) pace analysis",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct dash usage.",
                part: "a",
              },
              { level: "Level 1", marks: "0", descriptor: "Wrong.", part: "a" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct ellipsis.",
                part: "b",
              },
              { level: "Level 1", marks: "0", descriptor: "Wrong.", part: "b" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct colon.",
                part: "c",
              },
              { level: "Level 1", marks: "0", descriptor: "Wrong.", part: "c" },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Pace convincingly analysed.",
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
              "In (d) describing punctuation without linking to pace or effect.",
            ],
          },
        },
        {
          id: "cile-u8-style-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which punctuation mark creates an interruption or aside?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Comma" },
              { id: "b", text: "Dash" },
              { id: "c", text: "Colon" },
              { id: "d", text: "Full stop" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Dash effect",
                statement: "Dashes mark dramatic interruption or aside.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'The answer — when it came — surprised everyone' — dashes set off the aside.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Dash",
            commonErrors: [
              "Choosing comma — commas give slight pauses, not dramatic interruption.",
            ],
          },
        },
        {
          id: "cile-u8-style-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why does overusing exclamation marks weaken writing?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Overuse",
                statement:
                  "Effect punctuation loses power when used constantly.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Exclamation marks signal strong emotion — if everything is emphatic, nothing is.",
                working: "\\text{dilution}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "One '!' per paragraph is emphasis; five is noise — the reader stops noticing.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Exclamation marks lose impact through overuse: emotion marked everywhere becomes emotion marked nowhere — reserve them for genuine emphasis.",
            commonErrors: [
              "Saying they are 'unprofessional' — the issue is rhetorical dilution, not formality.",
            ],
          },
        },
        {
          id: "cile-u8-style-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many dots make an ellipsis? 'I don't know... maybe later.'",
          response: { type: "numeric", parts: [{ label: "Dots", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Ellipsis",
                statement:
                  "An ellipsis is exactly three dots indicating trailing off or omission.",
              },
            ],
            steps: [
              {
                reasoning: "'...' = 3 dots.",
                working: "3",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "3",
            commonErrors: ["Counting 2 or 4 — ellipsis is always three dots."],
          },
        },
        {
          id: "cile-u8-style-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "What pace does a semicolon create between two clauses?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A slight pause like a comma" },
              { id: "b", text: "A dramatic interruption like a dash" },
              { id: "c", text: "A trailing uncertainty like an ellipsis" },
              { id: "d", text: "A balanced, weighty pause" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Pacing scale",
                statement:
                  "Full stop (decisive) → comma (slight) → semicolon (balanced) → dash (interrupt) → ellipsis (trailing).",
              },
            ],
            steps: [
              {
                reasoning:
                  "Semicolon sits between comma and dash — a balanced pause linking equals.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** A balanced, weighty pause",
            commonErrors: ["Choosing (a) — semicolon is heavier than comma."],
          },
        },
        {
          id: "cile-u8-style-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Make this flat sentence dramatic: 'The door opened and a stranger walked in.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Dramatic punctuation",
                statement: "Dashes and ellipses control pace for effect.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Add a dash for a pause before the reveal: 'The door opened — and a stranger walked in.'",
                working: "\\text{dash}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Alternative: split with a full stop for decisiveness: 'The door opened. A stranger walked in.'",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Choose the effect deliberately — dash suspends, full stop lands.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Result creates anticipation rather than flat narration.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'The door opened — and a stranger walked in.' (dash suspends before the reveal) or 'The door opened. A stranger walked in.' (full stop lands decisively).",
            commonErrors: [
              "Adding '!' everywhere — drama comes from punctuation pace, not volume.",
            ],
          },
        },
        {
          id: "cile-u8-style-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "A paragraph contains 5 exclamation marks. If the guideline is about 1 per paragraph for emphasis, how many should be removed?",
          response: {
            type: "numeric",
            parts: [{ label: "To remove", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Exclamation limits",
                statement:
                  "Reserve '!' for genuine emphasis — overuse dilutes impact.",
              },
            ],
            steps: [
              {
                reasoning: "5 - 1 = 4 should be removed or replaced.",
                working: "5-1=4",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "4",
            commonErrors: ["Answering 5 — keep one for genuine emphasis."],
          },
        },
        {
          id: "cile-u8-style-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Does a rhetorical question take a question mark?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only at the end of a paragraph" },
              { id: "b", text: "Only in speech" },
              { id: "c", text: "No — it is not a real question" },
              { id: "d", text: "Yes — it is still punctuated as a question" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Rhetorical question mark",
                statement:
                  "Rhetorical questions are punctuated with '?' like any question.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Punctuation follows form, not function — it is still interrogative.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Yes — it is still punctuated as a question",
            commonErrors: [
              "Choosing (a) — rhetorical status affects meaning, not punctuation.",
            ],
          },
        },
        {
          id: "cile-u8-style-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Arrange these punctuation marks from fastest/most decisive to slowest/most trailing: full stop, comma, ellipsis, semicolon, dash.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Pacing scale",
                statement: "Full stop → comma → semicolon → dash → ellipsis.",
              },
            ],
            steps: [
              {
                reasoning: "Full stop is most decisive — hard stop.",
                working: "\\text{decisive}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Comma is a slight pause; semicolon a balanced one.",
                working: "\\text{mid}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Dash interrupts; ellipsis trails off — slowest.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Full stop (decisive) → comma (slight) → semicolon (balanced) → dash (interruption) → ellipsis (trailing).",
            commonErrors: [
              "Placing ellipsis before dash — dash interrupts actively, ellipsis trails passively.",
            ],
          },
        },
        {
          id: "cile-u8-style-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "How many ellipses appear in this passage? 'Well... I don't know... maybe.'",
          response: {
            type: "numeric",
            parts: [{ label: "Ellipses", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Counting ellipses",
                statement: "Each '...' group counts as one ellipsis.",
              },
            ],
            steps: [
              {
                reasoning: "Two '...' groups appear.",
                working: "2",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "2",
            commonErrors: [
              "Counting 6 dots — count ellipsis GROUPS, not individual dots.",
            ],
          },
        },
        {
          id: "cile-u8-style-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which mark indicates omitted text within a quotation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Apostrophe" },
              { id: "b", text: "Colon" },
              { id: "c", text: "Ellipsis" },
              { id: "d", text: "Exclamation mark" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Ellipsis for omission",
                statement: "Three dots show omitted or trailing text.",
              },
            ],
            steps: [
              {
                reasoning: "'She said...' with ellipsis marks words left out.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Ellipsis",
            commonErrors: [
              "Choosing apostrophe — that shows possession/contraction, not omission.",
            ],
          },
        },
        {
          id: "cile-u8-style-q15",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "Rewrite this flat narration with dramatic punctuation: 'The door opened and a stranger walked in and everyone gasped.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Punctuation for effect",
                statement:
                  "Dashes and full stops create suspense and emphasis.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Dash before the reveal: 'The door opened — and a stranger walked in.'",
                working: "\\text{dash}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Full stop before the reaction for punch: '...walked in. Everyone gasped.'",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Alternative: ellipsis for hesitation — 'The door opened... a stranger walked in.'",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Choose marks deliberately for the intended effect.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Result is dramatic, not just punctuated.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'The door opened — and a stranger walked in. Everyone gasped.' — dash suspends the reveal, full stop lands the reaction.",
            commonErrors: [
              "Sprinkling marks randomly — each mark should serve a deliberate effect.",
            ],
          },
        },
        {
          id: "cile-u8-style-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are punctuating a dramatic passage for effect (narrative or speech extract).",
          parts: [
            {
              label: "a",
              prompt:
                "Punctuate a sentence using a dash for an interruption or aside.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Punctuate a sentence using an ellipsis for trailing off.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Punctuate a sentence using a semicolon for a balanced pause.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Explain the different effect each mark creates.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Effect punctuation",
                statement:
                  "Each mark creates a distinct pace: interruption, trailing, balanced.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Dash correctly used for interruption/aside.",
                working: "\\text{dash}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Placement creates the intended break.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning:
                  "Ellipsis (three dots) used for trailing/hesitation.",
                working: "\\text{ellipsis}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Context supports the trailing effect.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Semicolon joins two related independent clauses.",
                working: "\\text{semicolon}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Clauses are genuinely independent.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Dash effect explained — interruption/drama.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Ellipsis effect explained — uncertainty/trailing.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Semicolon effect explained — balanced weight.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) correct dash usage (b) correct ellipsis usage (c) correct semicolon usage (d) three distinct effects explained",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct dash effect.",
                part: "a",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Wrong or random.",
                part: "a",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct ellipsis effect.",
                part: "b",
              },
              { level: "Level 1", marks: "0", descriptor: "Wrong.", part: "b" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct semicolon effect.",
                part: "c",
              },
              { level: "Level 1", marks: "0", descriptor: "Wrong.", part: "c" },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Three effects clearly explained.",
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
              "In (c) using a semicolon before a list — that is a colon's job.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cile-u8-punctuation-notes",
      title: "Punctuation — revision notes",
      summary:
        "Core punctuation functions, effect punctuation, and pacing control.",
      sections: [
        {
          heading: "Core punctuation",
          body: "Comma = pause/separate. Colon = introduce. Semicolon = join related clauses. Apostrophe = possession/contraction ('its' vs 'it's').",
        },
        {
          heading: "Effect punctuation",
          body: "Dash = interruption. Ellipsis = trailing/hesitation. Exclamation = emotion (use sparingly). Full stop = decisive.",
        },
        {
          heading: "Pacing",
          body: "Full stop (decisive) → comma (slight pause) → semicolon (balanced) → dash (interruption) → ellipsis (trailing). Overuse dilutes impact.",
        },
      ],
    },
  ],
};
