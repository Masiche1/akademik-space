import type { Lesson } from "../../../types.ts";

export const lesson81: Lesson = {
  id: "cile-u8-lesson-8-1",
  code: "8-1",
  title: "Sentence types and clause structure",
  goal: "I CAN identify and use simple, compound and complex sentences to control meaning and style.",
  standards: ["0861 Grammar: sentence structure"],
  vocabulary: [
    {
      term: "Clause",
      definition: "A group of words containing a subject and a verb.",
    },
    {
      term: "Simple sentence",
      definition: "One independent clause — one complete thought.",
    },
    {
      term: "Compound sentence",
      definition:
        "Two or more independent clauses joined by a conjunction or semicolon.",
    },
    {
      term: "Complex sentence",
      definition: "One independent clause plus one or more dependent clauses.",
    },
    {
      term: "Dependent clause",
      definition:
        "A clause that cannot stand alone — it depends on the main clause.",
    },
    {
      term: "Conjunction",
      definition:
        "A word that joins clauses or sentences — 'and', 'but', 'because', 'although'.",
    },
  ],
  concepts: [
    {
      id: "cile-u8-sentence-types",
      title: "Sentence types",
      skill:
        "Identify and construct simple, compound and complex sentences for clarity and effect.",
      lesson: {
        sections: [
          {
            heading: "The three types",
            body: "- **Simple**: one independent clause — 'The bell rang.' Clear, direct.\n- **Compound**: two independent clauses joined — 'The bell rang, and the class rushed out.' Balanced.\n- **Complex**: independent + dependent clause — 'Because the bell rang, the class rushed out.' Shows cause/effect.",
          },
          {
            heading: "Choosing the right type",
            body: "- **Simple**: for impact, clarity, or a series of actions.\n- **Compound**: for equal ideas joined together.\n- **Complex**: when one idea depends on another — cause, contrast, condition, time.",
          },
          {
            heading: "Sentence variety",
            body: "Mixing types creates rhythm. A paragraph of only simple sentences feels choppy; only complex sentences feel heavy. Variety keeps the reader engaged.",
          },
        ],
        keyFormulas: [
          {
            name: "Sentence types",
            statement:
              "Simple (one clause) → compound (equal clauses) → complex (dependent + independent).",
          },
        ],
        workedExample: {
          problem: "Classify: 'Although it was raining, we went outside.'",
          solution:
            "Complex — 'Although it was raining' is a dependent clause; 'we went outside' is independent. The dependent clause shows contrast.",
        },
      },
      questions: [
        {
          id: "cile-u8-sent-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is a simple sentence?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Because the bell rang, the class rushed out." },
              { id: "b", text: "The bell rang." },
              { id: "c", text: "The bell rang, and the class rushed out." },
              { id: "d", text: "When the bell rang, everyone left." },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Simple sentence",
                statement: "One independent clause only.",
              },
            ],
            steps: [
              {
                reasoning: "Only (c) has a single independent clause.",
                working: "\\text{one clause}",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** The bell rang.",
            commonErrors: [
              "Choosing (a) — that is compound (two independent clauses).",
            ],
          },
        },
        {
          id: "cile-u8-sent-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Combine these into a complex sentence showing cause: 'The road was icy. We drove slowly.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Complex sentence",
                statement:
                  "Dependent clause + independent clause joined by subordinating conjunction.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Identify cause-effect relationship: icy road → slow driving.",
                working: "\\text{cause→effect}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Use subordinating conjunction: 'Because the road was icy, we drove slowly.'",
                working: "\\text{'because'}",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'Because the road was icy, we drove slowly.' — complex sentence showing cause.",
            commonErrors: [
              "Using 'and' — that creates compound, not complex, and loses the causal link.",
            ],
          },
        },
        {
          id: "cile-u8-sent-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A paragraph uses only simple sentences: 'The room was dark. The floor was cold. The walls were bare. I sat down.' Rewrite it using a mix of sentence types for better style.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Sentence variety",
                statement: "Mixing types creates rhythm; all simple = choppy.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Problem: four simple sentences feel choppy and list-like.",
                working: "\\text{choppy}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix: combine some — 'The room was dark, the floor cold, the walls bare.' (compound/complex)",
                working: "\\text{combine}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Keep one simple for impact: 'I sat down.'",
                working: "\\text{keep simple}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Result: varied rhythm, better flow.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'The room was dark, the floor cold, the walls bare. I sat down.' — combined description with a short impact sentence.",
            commonErrors: [
              "Making everything one long complex sentence — variety requires mix.",
            ],
          },
        },
        {
          id: "cile-u8-sent-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are writing a descriptive paragraph and want to control rhythm.",
          parts: [
            {
              label: "a",
              prompt: "Write one simple sentence for impact.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Write one compound sentence joining two related ideas.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Write one complex sentence showing cause or contrast.",
              marks: 3,
            },
            {
              label: "d",
              prompt: "Explain how the variety affects the paragraph's rhythm.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Sentence variety",
                statement:
                  "Different types create different rhythms — variety keeps reader engaged.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Simple sentence is clear and direct.",
                working: "\\text{simple}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Creates impact.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Compound joins two independent clauses correctly.",
                working: "\\text{compound}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Conjunction or semicolon used correctly.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Complex has dependent + independent clause.",
                working: "\\text{complex}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Subordinating conjunction shows relationship.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Grammatically correct.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Variety explained — fast/slow, emphasis/flow.",
                working: "\\text{rhythm}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Accurate analysis.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) impactful simple (b) correct compound (c) correct complex with relationship (d) rhythm analysis",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Impactful simple sentence.",
                part: "a",
              },
              { level: "Level 1", marks: "0", descriptor: "Weak.", part: "a" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct compound.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Wrong type.",
                part: "b",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Correct complex with relationship.",
                part: "c",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial.",
                part: "c",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Rhythm explained.",
                part: "d",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "d" },
            ],
            commonErrors: [
              "In (c) using 'and' — that makes compound, not complex.",
            ],
          },
        },
        {
          id: "cile-u8-sent-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is a complex sentence?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The bell rang." },
              { id: "b", text: "The bell rang, and the class rushed out." },
              { id: "c", text: "The bell rang; the class left." },
              { id: "d", text: "Because the bell rang, the class rushed out." },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Complex sentence",
                statement:
                  "One independent clause plus at least one dependent clause.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Because the bell rang' is dependent; 'the class rushed out' is independent.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Because the bell rang, the class rushed out.",
            commonErrors: [
              "Choosing (b) — two independents joined by 'and' is compound.",
            ],
          },
        },
        {
          id: "cile-u8-sent-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "When should a writer choose a simple sentence over a complex one?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Sentence choice",
                statement:
                  "Simple sentences give impact and clarity; complex shows dependency.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Simple: for emphasis, punchy statements, or listing actions.",
                working: "\\text{impact}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Complex: when one idea depends on another — cause, contrast, condition.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Choose simple for impact, clarity and punch ('She stopped.'); choose complex when ideas depend on each other ('Because she stopped, the room noticed').",
            commonErrors: [
              "Thinking complex is always 'better' — simple sentences carry force too.",
            ],
          },
        },
        {
          id: "cile-u8-sent-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many DEPENDENT clauses appear across these three sentences? 'Because it rained, we stayed in.' 'The sun came out and we played.' 'When the bell rang, everyone left.'",
          response: {
            type: "numeric",
            parts: [{ label: "Dependent clauses", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Dependent clause",
                statement:
                  "A clause that cannot stand alone — begins with a subordinating conjunction.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Because it rained' and 'When the bell rang' are dependent = 2; the middle sentence has none.",
                working: "2",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "2",
            commonErrors: [
              "Counting all clauses — count only those that cannot stand alone.",
            ],
          },
        },
        {
          id: "cile-u8-sent-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "What effect does a complex sentence create that a compound one cannot?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It shows dependency — cause, contrast or condition",
              },
              { id: "b", text: "It removes all punctuation" },
              { id: "c", text: "It is always shorter" },
              { id: "d", text: "It joins two equal ideas" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Complex effect",
                statement:
                  "Dependent clauses express logical relationships — cause, time, contrast.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Because/although/when' clauses encode relationships compound sentences cannot.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(a)** It shows dependency — cause, contrast or condition",
            commonErrors: [
              "Choosing (a) — joining equal ideas is what COMPOUND sentences do.",
            ],
          },
        },
        {
          id: "cile-u8-sent-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Combine these two simple sentences into one complex sentence showing cause: 'The rain stopped. We went outside.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Sentence combining",
                statement:
                  "Subordinating conjunctions create complex sentences with logical links.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Choose a causal subordinating conjunction: 'because', 'since', 'as'.",
                working: "\\text{subordinator}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Correct structure: 'Because the rain stopped, we went outside.' or 'We went outside because the rain stopped.'",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Punctuation: comma if dependent clause comes first.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Cause relationship is explicit, not just sequence.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'Because the rain stopped, we went outside.' — dependent clause first with comma; causal link explicit.",
            commonErrors: [
              "Using 'and' — that creates a compound sentence and loses the causal meaning.",
            ],
          },
        },
        {
          id: "cile-u8-sent-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "A paragraph has 6 sentences: 2 are complex and 4 are simple. How many simple sentences does it contain?",
          response: {
            type: "numeric",
            parts: [{ label: "Simple sentences", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Sentence counting",
                statement: "Total minus complex = simple.",
              },
            ],
            steps: [
              {
                reasoning: "6 - 2 = 4 simple sentences.",
                working: "6-2=4",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "4",
            commonErrors: [
              "Answering 2 — that counts the complex sentences, not the simple ones.",
            ],
          },
        },
        {
          id: "cile-u8-sent-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is a compound sentence?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Because the bell rang, we left." },
              { id: "b", text: "The bell rang." },
              { id: "c", text: "The bell rang, and we left." },
              { id: "d", text: "Ringing loudly, the bell." },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Compound sentence",
                statement:
                  "Two independent clauses joined by a coordinating conjunction or semicolon.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'The bell rang' + 'we left' are both independent, joined by 'and'.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** The bell rang, and we left.",
            commonErrors: [
              "Choosing (b) — 'because' makes it complex, not compound.",
            ],
          },
        },
        {
          id: "cile-u8-sent-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Why is variety in sentence types important in extended writing?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Sentence variety",
                statement:
                  "Mixing simple, compound and complex creates rhythm and engagement.",
              },
            ],
            steps: [
              {
                reasoning: "Only simple sentences feel choppy and childish.",
                working: "\\text{choppy}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Only complex sentences feel heavy and tangled.",
                working: "\\text{heavy}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Variety controls pace and emphasis — readers stay engaged.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Sentence variety creates rhythm: simple sentences punch, complex ones explain relationships, compound ones balance — a monotone paragraph bores or exhausts the reader.",
            commonErrors: [
              "Saying variety is 'prettier' — it controls pace and meaning, not just style.",
            ],
          },
        },
        {
          id: "cile-u8-sent-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A paragraph has 5 sentences, all simple. Revision converts 2 of them into complex sentences. How many complex sentences does the paragraph now contain?",
          response: {
            type: "numeric",
            parts: [{ label: "Complex sentences", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Variety revision",
                statement: "Converting simple to complex adds variety.",
              },
            ],
            steps: [
              {
                reasoning: "2 sentences converted = 2 complex sentences.",
                working: "2",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "2",
            commonErrors: ["Answering 5 — conversion changes type, not count."],
          },
        },
        {
          id: "cile-u8-sent-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which shows the WEAKEST sentence variety?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Because the bell rang, the class left." },
              { id: "b", text: "The bell rang, and the class left." },
              { id: "c", text: "The bell rang; the class left quietly." },
              {
                id: "d",
                text: "The bell rang. The class left. The teacher smiled.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Variety",
                statement: "Three consecutive simple sentences are monotonous.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(a) is three simple sentences in a row — no variety.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(d)** The bell rang. The class left. The teacher smiled.",
            commonErrors: [
              "Choosing (b)-(d) — those each contain varied sentence types.",
            ],
          },
        },
        {
          id: "cile-u8-sent-q15",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "Rewrite this choppy passage with varied sentence types: 'The rain stopped. The sun came out. We went outside. We played football.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Sentence variety",
                statement:
                  "Combine and vary types for rhythm without losing clarity.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Combine related clauses: 'When the rain stopped, the sun came out.'",
                working: "\\text{complex}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Use compound for equal actions: 'We went outside and played football.'",
                working: "\\text{compound}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Keep one simple sentence for punch: 'We won.'",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Result mixes types — not all simple, not all complex.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Variety serves meaning — cause and sequence are clear.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "e.g. 'When the rain stopped, the sun came out. We went outside and played football. We won.' — complex, compound, simple mixed for rhythm.",
            commonErrors: [
              "Making every sentence complex — variety means a mix, not uniformity of a new kind.",
            ],
          },
        },
        {
          id: "cile-u8-sent-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are writing a short paragraph and want to demonstrate control of sentence types.",
          parts: [
            { label: "a", prompt: "Write one simple sentence.", marks: 1 },
            {
              label: "b",
              prompt:
                "Write one compound sentence and underline the joining word.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Write one complex sentence showing cause or contrast.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain how the three types work together in your paragraph.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Sentence types",
                statement:
                  "Simple = one clause; compound = equal clauses; complex = dependent + independent.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Simple sentence has exactly one independent clause.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Compound has two independent clauses.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Joining word correctly identified.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Complex has independent + dependent clause.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Logical relationship (cause/contrast) is clear.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Each type's function explained.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Variety's effect on rhythm explained.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Paragraph reads coherently.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Explanation shows deliberate choice.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) one-clause simple (b) two-clause compound + joiner (c) dependent+independent complex (d) functions + rhythm explained",
            levels: [
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Correct simple sentence.",
                part: "a",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Wrong type.",
                part: "a",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct compound + joiner.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Wrong type.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct complex + clear relation.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Wrong type.",
                part: "c",
              },
              {
                level: "Level 3",
                marks: "3-4",
                descriptor: "Functions and rhythm explained.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Partial explanation.",
                part: "d",
              },
            ],
            commonErrors: [
              "In (c) using 'and' between clauses — that creates compound, not complex.",
            ],
          },
        },
      ],
    },
    {
      id: "cile-u8-clause-types",
      title: "Clause types and sentence combining",
      skill:
        "Distinguish independent and dependent clauses and combine them correctly for meaning.",
      lesson: {
        sections: [
          {
            heading: "Independent vs dependent",
            body: "- **Independent**: can stand alone — 'The rain stopped.'\n- **Dependent**: cannot stand alone — 'Because the rain stopped' (incomplete).\n- Dependent clauses begin with subordinating conjunctions: because, although, when, if, while, since.",
          },
          {
            heading: "Combining clauses",
            body: "- **Two independent**: compound — 'The rain stopped, and the sun came out.'\n- **Independent + dependent**: complex — 'Because the rain stopped, the sun came out.'\n- **Dependent + independent**: complex, reversed — 'The sun came out because the rain stopped.'\n\nPunctuation matters: dependent clause first → comma; independent first → no comma.",
          },
        ],
        keyFormulas: [
          {
            name: "Clause combining",
            statement:
              "Independent + independent = compound. Independent + dependent = complex. Dependent first = comma.",
          },
        ],
        workedExample: {
          problem: "Punctuate: 'Because it was late we went home.'",
          solution:
            "'Because it was late, we went home.' — dependent clause first requires a comma.",
        },
      },
      questions: [
        {
          id: "cile-u8-clause-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is a dependent clause?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The rain stopped." },
              { id: "b", text: "The sun came out." },
              { id: "c", text: "Because the rain stopped" },
              { id: "d", text: "We went home." },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Dependent clause",
                statement:
                  "Cannot stand alone — begins with subordinating conjunction.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Because the rain stopped' is incomplete — needs a main clause.",
                working: "\\text{'because'}",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Because the rain stopped",
            commonErrors: ["Choosing (a) — that is independent."],
          },
        },
        {
          id: "cile-u8-clause-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Punctuate correctly: 'When the bell rang the class rushed out.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Comma after dependent clause",
                statement:
                  "Dependent clause first requires a comma before the independent clause.",
              },
            ],
            steps: [
              {
                reasoning: "'When the bell rang' is dependent — needs comma.",
                working: "\\text{dependent first}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Correct: 'When the bell rang, the class rushed out.'",
                working: "\\text{comma}",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "'When the bell rang, the class rushed out.'",
            commonErrors: ["No comma — dependent clause first requires one."],
          },
        },
        {
          id: "cile-u8-clause-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Combine these into one complex sentence: 'The test was hard. I passed.' Show the relationship clearly.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Complex sentence",
                statement:
                  "Dependent clause shows the relationship (contrast, cause, time).",
              },
            ],
            steps: [
              {
                reasoning: "Relationship: contrast — hard but passed.",
                working: "\\text{contrast}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Use 'although' or 'even though': 'Although the test was hard, I passed.'",
                working: "\\text{'although'}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Dependent first → comma required.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Correct punctuation and structure.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'Although the test was hard, I passed.' — complex sentence showing contrast with correct punctuation.",
            commonErrors: [
              "'Although the test was hard I passed' — missing comma.",
            ],
          },
        },
        {
          id: "cile-u8-clause-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are combining clauses for a narrative.",
          parts: [
            {
              label: "a",
              prompt:
                "Write a compound sentence joining two independent clauses.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Write a complex sentence with a dependent clause first.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Write the same complex sentence with the independent clause first.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Explain the punctuation difference between (b) and (c).",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Clause combining",
                statement:
                  "Dependent first = comma; independent first = no comma (usually).",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Two independent clauses joined correctly.",
                working: "\\text{compound}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Conjunction or semicolon used.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Dependent clause first, comma before independent.",
                working: "\\text{dep first}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Relationship clear.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Correct punctuation.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "Independent first, dependent after — no comma needed.",
                working: "\\text{ind first}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct punctuation.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Comma rule explained accurately.",
                working: "\\text{comma rule}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Clear explanation.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) correct compound (b) dependent-first complex with comma (c) independent-first complex without comma (d) comma rule explained",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct compound.",
                part: "a",
              },
              { level: "Level 1", marks: "0", descriptor: "Wrong.", part: "a" },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Correct complex with comma.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Missing comma.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct complex no comma.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Wrong punctuation.",
                part: "c",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Rule explained.",
                part: "d",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "d" },
            ],
            commonErrors: [
              "In (d) saying 'always use comma' — the rule depends on clause order.",
            ],
          },
        },
        {
          id: "cile-u8-clause-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which word typically begins a dependent clause?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Or" },
              { id: "b", text: "But" },
              { id: "c", text: "And" },
              { id: "d", text: "Because" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Subordinating conjunction",
                statement:
                  "Because/although/when/if/while/since introduce dependent clauses.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Because' is subordinating; 'and/but/or' are coordinating.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Because",
            commonErrors: [
              "Choosing 'and' — coordinating conjunctions join equals, they don't subordinate.",
            ],
          },
        },
        {
          id: "cile-u8-clause-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the test for whether a clause is dependent?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Dependent test",
                statement:
                  "A dependent clause cannot stand alone as a complete sentence.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Try reading it alone: 'Because the rain stopped' is incomplete — it leaves a question hanging.",
                working: "\\text{incomplete}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "It usually begins with a subordinating conjunction signalling dependency.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "A dependent clause cannot stand alone — it begins with a subordinating conjunction and leaves the thought unfinished until joined to an independent clause.",
            commonErrors: [
              "Checking only for a verb — dependents have verbs too; the test is standalone completeness.",
            ],
          },
        },
        {
          id: "cile-u8-clause-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Count the dependent clauses: 'Because it rained' / 'we stayed in' / 'although she tried' / 'she failed'.",
          response: {
            type: "numeric",
            parts: [{ label: "Dependent clauses", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Dependent clause",
                statement:
                  "Clauses starting with because/although/when cannot stand alone.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Because it rained' and 'although she tried' are dependent = 2.",
                working: "2",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "2",
            commonErrors: [
              "Counting 'we stayed in' — that is independent and can stand alone.",
            ],
          },
        },
        {
          id: "cile-u8-clause-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "How should this be punctuated? 'Because it was late we went home.'",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Because it was late, we went home." },
              { id: "b", text: "Because, it was late we went home." },
              { id: "c", text: "Because it was late; we went home." },
              { id: "d", text: "No punctuation needed" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Comma after fronted dependent",
                statement:
                  "A dependent clause before the main clause takes a comma.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Comma separates the fronted dependent clause from the independent clause.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Because it was late, we went home.",
            commonErrors: [
              "Choosing (d) — semicolons join independent clauses only.",
            ],
          },
        },
        {
          id: "cile-u8-clause-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Fix this run-on: 'I was late I missed the bus.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Run-on repair",
                statement:
                  "Two independent clauses need a full stop, semicolon, or comma+conjunction.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Identify two independent clauses: 'I was late' and 'I missed the bus'.",
                working: "\\text{two independents}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Option A: full stop — 'I was late. I missed the bus.'",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Option B: conjunction — 'I was late, so I missed the bus.' (comma required)",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "A bare comma ('I was late, I missed the bus') is a comma splice — still wrong.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'I was late, so I missed the bus.' or 'I was late. I missed the bus.' — never a bare comma.",
            commonErrors: [
              "Using a comma alone — comma splice is still a run-on error.",
            ],
          },
        },
        {
          id: "cile-u8-clause-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many commas does this sentence need? 'Because it was late we went home.'",
          response: {
            type: "numeric",
            parts: [{ label: "Commas needed", answer: 1 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Fronted clause comma",
                statement: "Dependent clause first requires exactly one comma.",
              },
            ],
            steps: [
              {
                reasoning: "One comma after 'late' before 'we'.",
                working: "1",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "1",
            commonErrors: ["Answering 2 — only one boundary needs marking."],
          },
        },
        {
          id: "cile-u8-clause-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which joining creates a COMPOUND sentence?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "'When' between clauses" },
              { id: "b", text: "'Although' between clauses" },
              { id: "c", text: "'Because' between clauses" },
              { id: "d", text: "'And' between two independent clauses" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Compound joining",
                statement:
                  "Coordinating conjunctions (and/but/or) join independent clauses.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'And' coordinates equals → compound; because/although/when subordinate → complex.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** 'And' between two independent clauses",
            commonErrors: [
              "Choosing 'because' — that creates a dependent clause (complex).",
            ],
          },
        },
        {
          id: "cile-u8-clause-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain the comma rule for complex sentences: when is a comma needed and when is it not?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Complex sentence punctuation",
                statement:
                  "Comma after fronted dependent clause; no comma when independent comes first.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Dependent first: 'Because it rained, we stayed in.' — comma marks the boundary.",
                working: "\\text{dep first → comma}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Independent first: 'We stayed in because it rained.' — no comma needed.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Reason: the comma signals where the dependent clause ends.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "A comma follows a dependent clause placed BEFORE the main clause ('Because it rained, we stayed in'); when the independent clause comes first, no comma is needed ('We stayed in because it rained').",
            commonErrors: [
              "Always using a comma or never using one — the rule depends on clause order.",
            ],
          },
        },
        {
          id: "cile-u8-clause-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "How many commas does this sentence need? 'Although the test was hard I passed.'",
          response: {
            type: "numeric",
            parts: [{ label: "Commas needed", answer: 1 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Fronted dependent comma",
                statement: "Dependent clause first requires one comma.",
              },
            ],
            steps: [
              {
                reasoning: "Comma after 'hard' before 'I passed'.",
                working: "1",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "1",
            commonErrors: [
              "Answering 0 — the fronted 'although' clause needs separation.",
            ],
          },
        },
        {
          id: "cile-u8-clause-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is wrong with 'Running down the street.' as a standalone sentence?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It has no subject — it is a fragment" },
              { id: "b", text: "It needs an exclamation mark" },
              { id: "c", text: "It is too short" },
              { id: "d", text: "It uses the wrong tense" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fragment",
                statement:
                  "A complete sentence needs a subject and a finite verb.",
              },
            ],
            steps: [
              {
                reasoning: "'Running' has no subject — who is running?",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** It has no subject — it is a fragment",
            commonErrors: [
              "Calling it a dependent clause — it lacks even the structure of one; it is a fragment.",
            ],
          },
        },
        {
          id: "cile-u8-clause-q15",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "Combine these clauses correctly with proper punctuation: 'I studied hard' + 'I passed the exam' + 'because I was nervous'.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Clause combining",
                statement:
                  "Use conjunctions and punctuation to build grammatical complex/compound sentences.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Because I was nervous' is dependent — attach it to an independent clause.",
                working: "\\text{dependent}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Combine independents: 'I studied hard and I passed the exam.' or semicolon.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Add dependent: 'Although I was nervous, I studied hard and passed the exam.'",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Check punctuation: comma after fronted dependent clause.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Result is grammatical and logically clear.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "e.g. 'Although I was nervous, I studied hard and passed the exam.' — dependent clause fronted with comma, independents joined by 'and'.",
            commonErrors: [
              "'I studied hard I passed the exam' — run-on; needs conjunction or punctuation.",
            ],
          },
        },
        {
          id: "cile-u8-clause-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are analysing and correcting clause structure in a short text.",
          parts: [
            {
              label: "a",
              prompt:
                "Identify the independent and dependent clauses in 'Because it was late, we went home.'",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Rewrite it with the independent clause first.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain how the punctuation changes.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Create your own complex sentence showing a different logical relationship (time or contrast).",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Clause analysis",
                statement:
                  "Identify clause types → reorder → adjust punctuation → create.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Dependent ('Because it was late') and independent ('we went home') correctly identified.",
                working: "\\text{identify}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Labels accurate.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning:
                  "Reordered correctly: 'We went home because it was late.'",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Meaning preserved.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "Comma removed when independent comes first — rule explained.",
                working: "\\text{comma rule}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Explanation is accurate.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "New sentence is genuinely complex.",
                working: "\\text{complex}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Shows a different relationship (time/contrast).",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Punctuation is correct.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) clauses identified (b) reordered (c) comma rule explained (d) correct new complex sentence",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Clauses correctly identified.",
                part: "a",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Misidentified.",
                part: "a",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct reorder, meaning kept.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Wrong or changed meaning.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Accurate punctuation explanation.",
                part: "c",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "c" },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Correct new complex sentence.",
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
              "In (b) keeping the comma after reordering — independent-first needs no comma.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cile-u8-sentence-structure-notes",
      title: "Sentence types and clauses — revision notes",
      summary:
        "Simple, compound, complex sentences; independent vs dependent clauses; punctuation rules.",
      sections: [
        {
          heading: "Sentence types",
          body: "Simple = one clause. Compound = two independent clauses (conjunction/semicolon). Complex = independent + dependent (subordinating conjunction).",
        },
        {
          heading: "Clauses and punctuation",
          body: "Independent = complete thought. Dependent = cannot stand alone (because, although, when). Dependent first = comma; independent first = usually no comma.",
        },
        {
          heading: "Style",
          body: "Mix sentence types for rhythm. Simple = impact. Compound = balance. Complex = cause/contrast/condition. Variety keeps readers engaged.",
        },
      ],
    },
  ],
};
