import type { Lesson } from "../../../types.ts";

export const lesson83: Lesson = {
  id: "cile-u8-lesson-8-3",
  code: "8-3",
  title: "Tense, agreement and paragraph mechanics",
  goal: "I CAN maintain tense consistency, subject-verb agreement and coherent paragraphing in extended writing.",
  standards: ["0861 Grammar: accuracy and mechanics"],
  vocabulary: [
    {
      term: "Tense consistency",
      definition:
        "Keeping the same time frame throughout a text unless deliberately shifting.",
    },
    {
      term: "Subject-verb agreement",
      definition:
        "The verb must match the subject in number — 'she walks', 'they walk'.",
    },
    {
      term: "Singular/plural",
      definition: "One vs many — affects verb form and pronoun choice.",
    },
    {
      term: "Paragraph unity",
      definition: "Every paragraph develops one main idea.",
    },
    {
      term: "Run-on sentence",
      definition:
        "Two independent clauses joined without proper punctuation or conjunction.",
    },
    {
      term: "Fragment",
      definition: "An incomplete sentence missing a subject or verb.",
    },
  ],
  concepts: [
    {
      id: "cile-u8-tense-agreement",
      title: "Tense and agreement",
      skill:
        "Maintain tense consistency and subject-verb agreement throughout extended writing.",
      lesson: {
        sections: [
          {
            heading: "Tense consistency",
            body: "Choose a time frame and hold it:\n\n- **Past**: 'She walked to school.' (narrative, recount)\n- **Present**: 'She walks to school.' (general truth, instructions)\n- **Future**: 'She will walk to school.' (predictions, plans)\n\nShifts must be deliberate — 'She walked in, then she is tired' is an error unless intentional.",
          },
          {
            heading: "Subject-verb agreement",
            body: "The verb matches the subject's number:\n\n- Singular: 'The dog barks', 'She is', 'He has'.\n- Plural: 'The dogs bark', 'They are', 'They have'.\n\nTricky cases: 'The group of students is' (singular — group is the subject), 'Neither of them is' (singular).",
          },
          {
            heading: "Common errors",
            body: "- 'She don't' → 'She doesn't'\n- 'They was' → 'They were'\n- 'The data is' → 'The data are' (or 'data is' in informal usage — check style guide)\n- Run-ons: 'I went home I was tired' → needs punctuation/conjunction.",
          },
        ],
        keyFormulas: [
          {
            name: "Accuracy rules",
            statement:
              "Hold tense; match verb to subject number; punctuate clause boundaries.",
          },
        ],
        workedExample: {
          problem: "Fix: 'The team of players are winning. They was happy.'",
          solution:
            "'The team of players is winning. They were happy.' — 'team' is singular (is); 'they' is plural (were).",
        },
      },
      questions: [
        {
          id: "cile-u8-tense-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which sentence has correct subject-verb agreement?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The team be winning." },
              { id: "b", text: "The team were winning." },
              { id: "c", text: "The team is winning." },
              { id: "d", text: "The team are winning." },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Agreement",
                statement: "'Team' is singular → 'is'.",
              },
            ],
            steps: [
              {
                reasoning: "'Team' is singular collective noun → 'is'.",
                working: "\\text{'is'}",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** The team is winning.",
            commonErrors: [
              "Choosing (a) — 'players' might tempt plural, but 'team' is the subject.",
            ],
          },
        },
        {
          id: "cile-u8-tense-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Fix the tense inconsistency: 'She walked to school. She is late for class.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Tense consistency",
                statement:
                  "Keep the same time frame unless shifting deliberately.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Problem: 'walked' (past) then 'is' (present) — inconsistent.",
                working: "\\text{inconsistent}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix: 'She walked to school. She was late for class.' — both past.",
                working: "\\text{both past}",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'She walked to school. She was late for class.' — consistent past tense.",
            commonErrors: [
              "Changing 'walked' to 'walks' — either fix works, but consistency is key.",
            ],
          },
        },
        {
          id: "cile-u8-tense-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Identify and correct all errors: 'The group of students are studying. They was excited about the trip. Me and him went to the shop.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Agreement and case",
                statement:
                  "Subject-verb agreement and pronoun case must be correct.",
              },
            ],
            steps: [
              {
                reasoning: "Error 1: 'group...are' → 'group...is' (singular).",
                working: "\\text{'is'}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Error 2: 'was' → 'were' (they = plural).",
                working: "\\text{'were'}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Error 3: 'Me and him' → 'He and I' (subject pronouns).",
                working: "\\text{'He and I'}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "All corrections applied.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'The group of students is studying. They were excited about the trip. He and I went to the shop.'",
            commonErrors: [
              "Missing 'Me and him' — check pronoun case, not just agreement.",
            ],
          },
        },
        {
          id: "cile-u8-tense-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are proofreading an extended passage for accuracy.",
          parts: [
            { label: "a", prompt: "Identify a tense inconsistency.", marks: 2 },
            {
              label: "b",
              prompt: "Identify a subject-verb agreement error.",
              marks: 2,
            },
            { label: "c", prompt: "Identify a pronoun case error.", marks: 2 },
            { label: "d", prompt: "Correct all three errors.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Accuracy checking",
                statement:
                  "Tense, agreement and pronoun case are the main accuracy checks.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Tense inconsistency identified.",
                working: "\\text{tense}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Example given.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Agreement error identified.",
                working: "\\text{agreement}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Example given.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Pronoun case error identified.",
                working: "\\text{case}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Example given.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "All corrections accurate.",
                working: "\\text{corrections}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Corrections maintain meaning.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "No new errors introduced.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) tense error + example (b) agreement error + example (c) pronoun error + example (d) all corrected",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Tense error identified.",
                part: "a",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "a" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Agreement error identified.",
                part: "b",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "b" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Pronoun error identified.",
                part: "c",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "c" },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "All corrections accurate.",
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
              "Missing pronoun case — check 'I/me', 'he/him', 'she/her', 'they/them'.",
            ],
          },
        },
        {
          id: "cile-u8-tense-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which sentence has correct subject-verb agreement?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "They be late." },
              { id: "b", text: "They is late." },
              { id: "c", text: "They were late." },
              { id: "d", text: "They was late." },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Agreement",
                statement: "Plural subjects take plural verbs — 'they were'.",
              },
            ],
            steps: [
              {
                reasoning: "'They' is plural → 'were', not 'was'.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** They were late.",
            commonErrors: [
              "Choosing (a) — 'was' is singular; 'they' needs 'were'.",
            ],
          },
        },
        {
          id: "cile-u8-tense-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is tense consistency important in extended writing?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Tense consistency",
                statement:
                  "Holding one time frame keeps the narrative or explanation coherent.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Random shifts confuse the reader about when events happen.",
                working: "\\text{clarity}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Consistency signals control — deliberate shifts are meaningful, accidental ones are errors.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Tense consistency keeps the time frame clear: random shifts confuse readers about sequence, while deliberate shifts (e.g. past narrative with present commentary) are meaningful — accidental shifts are errors.",
            commonErrors: [
              "Saying it is 'just a rule' — consistency serves reader comprehension.",
            ],
          },
        },
        {
          id: "cile-u8-tense-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A paragraph is written in the past tense and contains 6 verbs. How many verbs should be in the past tense?",
          response: {
            type: "numeric",
            parts: [{ label: "Past-tense verbs", answer: 6 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Tense consistency",
                statement:
                  "All verbs in a consistent past-tense text stay past.",
              },
            ],
            steps: [
              {
                reasoning: "All 6 verbs should be past tense.",
                working: "6",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "6",
            commonErrors: [
              "Answering fewer — a consistent text keeps ALL verbs in frame unless deliberately shifted.",
            ],
          },
        },
        {
          id: "cile-u8-tense-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is a DELIBERATE, acceptable tense shift?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "'She walked in. She is tired now.' — past narrative, present result",
              },
              { id: "b", text: "'She walking home yesterday.'" },
              { id: "c", text: "'She walked in, then she is tired.'" },
              { id: "d", text: "'She walk in and she ran out.'" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Deliberate shift",
                statement:
                  "Shifting tense to mark a change in time frame is acceptable when purposeful.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(b) shifts to present to mark a current result — a meaningful transition.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(a)** 'She walked in. She is tired now.' — past narrative, present result",
            commonErrors: [
              "Choosing (a) — mid-sentence shift without purpose is an error.",
            ],
          },
        },
        {
          id: "cile-u8-tense-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Fix both errors in this sentence: 'She don't like it and they was late.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Agreement",
                statement:
                  "Verb must match subject number — 'she doesn't', 'they were'.",
              },
            ],
            steps: [
              {
                reasoning: "Error 1: 'She don't' → 'She doesn't' (singular).",
                working: "\\text{doesn't}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Error 2: 'they was' → 'they were' (plural).",
                working: "\\text{were}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Result: 'She doesn't like it and they were late.'",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Both subjects checked — singular vs plural.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "'She doesn't like it and they were late.'",
            commonErrors: [
              "Fixing only one error — check every subject-verb pair.",
            ],
          },
        },
        {
          id: "cile-u8-tense-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many errors are in this sentence? 'She don't like it and they was late.'",
          response: {
            type: "numeric",
            parts: [{ label: "Errors", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Agreement errors",
                statement: "Count each agreement violation separately.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'don't' (should be 'doesn't') and 'was' (should be 'were') = 2 errors.",
                working: "2",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "2",
            commonErrors: [
              "Answering 1 — two separate subject-verb agreements are wrong.",
            ],
          },
        },
        {
          id: "cile-u8-tense-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is correct: 'Neither of them is' or 'Neither of them are'?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Neither of them were being" },
              { id: "b", text: "Neither of them is" },
              { id: "c", text: "Neither of them be" },
              { id: "d", text: "Neither of them are" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Tricky agreement",
                statement: "'Neither' is singular — takes 'is'.",
              },
            ],
            steps: [
              {
                reasoning: "'Neither of them' is grammatically singular.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Neither of them is",
            commonErrors: [
              "Choosing (b) — 'them' tempts plural, but 'neither' is singular.",
            ],
          },
        },
        {
          id: "cile-u8-tense-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why 'The group of students is' is correct even though 'students' is plural.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Head noun agreement",
                statement:
                  "The verb agrees with the head noun — 'group', not 'students'.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The subject is 'group' (singular); 'of students' is a prepositional phrase.",
                working: "\\text{head noun}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Remove the phrase: 'The group is...' — clearly singular.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Test: ignore intervening phrases when checking agreement.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "The subject is 'group' (singular); 'of students' is a modifier. Strip it away — 'The group is winning' — and the singular verb is clear.",
            commonErrors: [
              "Agreeing with the nearest noun — agreement follows the HEAD noun.",
            ],
          },
        },
        {
          id: "cile-u8-tense-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A paragraph contains 8 verbs. 3 have agreement errors. How many verbs are correct?",
          response: {
            type: "numeric",
            parts: [{ label: "Correct verbs", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Correct count",
                statement: "Total verbs minus erroneous verbs.",
              },
            ],
            steps: [
              {
                reasoning: "8 - 3 = 5 correct verbs.",
                working: "8-3=5",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "5",
            commonErrors: [
              "Answering 3 — that counts the errors, not the correct verbs.",
            ],
          },
        },
        {
          id: "cile-u8-tense-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is a run-on sentence?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "I went home because I was tired." },
              { id: "b", text: "I went home I was tired." },
              { id: "c", text: "I went home; I was tired." },
              { id: "d", text: "I went home, and I was tired." },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Run-on",
                statement:
                  "Two independent clauses joined with no punctuation or conjunction.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(c) has two clauses with nothing between them — classic run-on.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** I went home I was tired.",
            commonErrors: [
              "Choosing (b) — comma + conjunction is correct, not a run-on.",
            ],
          },
        },
        {
          id: "cile-u8-tense-q15",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "Fix all errors in this passage: 'The team of players are winning. They was happy. She don't know why.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Accuracy fixing",
                statement: "Check every subject-verb agreement.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'team of players are' → 'is' (head noun 'team' singular).",
                working: "\\text{is}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "'They was' → 'They were' (plural).",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "'She don't' → 'She doesn't' (singular).",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Result: 'The team of players is winning. They were happy. She doesn't know why.'",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "All three subjects checked for number.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'The team of players is winning. They were happy. She doesn't know why.'",
            commonErrors: [
              "Changing 'players' to force plural — the subject is 'team'.",
            ],
          },
        },
        {
          id: "cile-u8-tense-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are proofreading a paragraph for tense consistency and subject-verb agreement.",
          parts: [
            {
              label: "a",
              prompt: "Identify the tense used and check all verbs match it.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Find and correct two subject-verb agreement errors.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Check for any tense shifts and say whether each is deliberate.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Write a corrected version of one sentence and explain your fix.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Accuracy proofreading",
                statement: "Tense frame + agreement + deliberate shifts.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Tense identified correctly and verbs checked against it.",
                working: "\\text{tense}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Any inconsistencies noted.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Two agreement errors correctly identified.",
                working: "\\text{errors}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Corrections are accurate.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "Shifts identified and classified deliberate/accidental.",
                working: "\\text{shifts}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Classification is justified.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Corrected sentence is accurate.",
                working: "\\text{fixed}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Explanation identifies the specific rule.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Fix is convincing.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) tense verified (b) two agreement fixes (c) shifts classified (d) corrected sentence + rule explained",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Tense check complete.",
                part: "a",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Missed inconsistencies.",
                part: "a",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Two correct fixes.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Missed or wrong.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Shifts classified.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Ignored.",
                part: "c",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Corrected sentence + rule explained.",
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
              "In (c) treating all shifts as errors — deliberate shifts can be valid.",
            ],
          },
        },
      ],
    },
    {
      id: "cile-u8-paragraph-mechanics",
      title: "Paragraph and sentence mechanics",
      skill:
        "Avoid fragments, run-ons and ensure paragraphs develop one coherent idea.",
      lesson: {
        sections: [
          {
            heading: "Fragments",
            body: "A fragment is an incomplete sentence — missing subject or verb:\n\n- 'Running down the street.' (no subject)\n- 'Because it was late.' (dependent clause alone)\n\nFix: add the missing element or attach to another sentence.",
          },
          {
            heading: "Run-ons",
            body: "A run-on joins two independent clauses without proper punctuation:\n\n- 'I went home I was tired.' → 'I went home. I was tired.' or 'I went home because I was tired.'\n\nFix: full stop, semicolon, comma + conjunction, or subordinating conjunction.",
          },
          {
            heading: "Paragraph unity",
            body: "Each paragraph develops ONE idea:\n\n- Topic sentence states the idea.\n- Supporting sentences develop it.\n- If a paragraph has two ideas, split it or combine them logically.",
          },
        ],
        keyFormulas: [
          {
            name: "Sentence health",
            statement:
              "Complete sentence = subject + verb + complete thought. Paragraph = one idea.",
          },
        ],
        workedExample: {
          problem:
            "Fix: 'The bell rang. Everyone rushed out. Because it was recess.'",
          solution:
            "'Because it was recess, everyone rushed out when the bell rang.' — the fragment is absorbed into a complete complex sentence.",
        },
      },
      questions: [
        {
          id: "cile-u8-mech-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is a fragment?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Running down the street." },
              { id: "b", text: "Everyone left." },
              { id: "c", text: "She was tired." },
              { id: "d", text: "The bell rang." },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fragment",
                statement: "Incomplete sentence missing subject or verb.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Running down the street' has no subject — who is running?",
                working: "\\text{no subject}",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Running down the street.",
            commonErrors: ["Choosing (a) — that is complete."],
          },
        },
        {
          id: "cile-u8-mech-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Fix the run-on: 'I went home I was tired.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Run-on fix",
                statement:
                  "Two independent clauses need punctuation or conjunction.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Problem: two complete thoughts joined without punctuation.",
                working: "\\text{run-on}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix: 'I went home. I was tired.' or 'I went home because I was tired.'",
                working: "\\text{period or 'because'}",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'I went home. I was tired.' or 'I went home because I was tired.'",
            commonErrors: [
              "'I went home, I was tired' — comma splice is still wrong.",
            ],
          },
        },
        {
          id: "cile-u8-mech-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A paragraph reads: 'The market was busy. The food was delicious. My friend lives in Paris. The weather was sunny.' Identify the paragraph unity problem and fix it.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Paragraph unity",
                statement:
                  "One paragraph = one idea; unrelated sentences break unity.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Problem: 'My friend lives in Paris' is unrelated to market/food/weather.",
                working: "\\text{unrelated}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix: remove the unrelated sentence or move it to a different paragraph.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "The remaining sentences share a theme (market visit).",
                working: "\\text{theme}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Result: unified paragraph.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Remove 'My friend lives in Paris' — it breaks the paragraph's unity. The remaining sentences (market, food, weather) all describe the visit coherently.",
            commonErrors: [
              "Keeping all sentences — unity requires relevance, not just grammatical correctness.",
            ],
          },
        },
        {
          id: "cile-u8-mech-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are proofreading a paragraph for sentence-level errors.",
          parts: [
            { label: "a", prompt: "Identify a fragment.", marks: 2 },
            { label: "b", prompt: "Identify a run-on.", marks: 2 },
            {
              label: "c",
              prompt: "Identify a paragraph unity problem.",
              marks: 2,
            },
            { label: "d", prompt: "Correct all three issues.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Mechanics checking",
                statement:
                  "Fragments, run-ons and unity are the main sentence-level checks.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Fragment identified.",
                working: "\\text{fragment}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Example given.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Run-on identified.",
                working: "\\text{run-on}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Example given.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Unity problem identified.",
                working: "\\text{unity}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Example given.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Corrections accurate.",
                working: "\\text{corrections}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Corrections maintain meaning.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "All issues resolved.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) fragment + example (b) run-on + example (c) unity problem + example (d) all corrected",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Fragment identified.",
                part: "a",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "a" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Run-on identified.",
                part: "b",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "b" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Unity problem identified.",
                part: "c",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "c" },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "All corrections accurate.",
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
              "Missing one error type — check fragments, run-ons AND unity.",
            ],
          },
        },
        {
          id: "cile-u8-mech-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is a fragment?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "We went home." },
              { id: "b", text: "Because it was late." },
              { id: "c", text: "Everyone left." },
              { id: "d", text: "The bell rang." },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fragment",
                statement:
                  "Incomplete sentence — dependent clause alone or missing subject/verb.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Because it was late' cannot stand alone — it is a dependent clause fragment.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Because it was late.",
            commonErrors: [
              "Choosing a complete simple sentence — fragments lack a complete thought.",
            ],
          },
        },
        {
          id: "cile-u8-mech-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Name the four correct ways to fix a run-on sentence.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Run-on repair",
                statement:
                  "Full stop, semicolon, comma+conjunction, or subordinating conjunction.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Full stop between clauses: 'I went home. I was tired.'",
                working: "\\text{period}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Semicolon, comma+conjunction ('and/but/so'), or subordinator ('because/when').",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Full stop, semicolon, comma + coordinating conjunction ('so'), or subordinating conjunction ('because') — never a bare comma.",
            commonErrors: [
              "Listing 'comma alone' — comma splice is still a run-on.",
            ],
          },
        },
        {
          id: "cile-u8-mech-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'I went home I was tired.' is a run-on. How many sentences should it become?",
          response: {
            type: "numeric",
            parts: [{ label: "Sentences needed", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Run-on fix",
                statement:
                  "Two independent clauses need two properly joined sentences or clauses.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'I went home' and 'I was tired' are two clauses = 2 sentences (or joined properly).",
                working: "2",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "2",
            commonErrors: [
              "Answering 1 — the run-on is not one correct sentence.",
            ],
          },
        },
        {
          id: "cile-u8-mech-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why is 'I went home, I was tired.' still wrong?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It is too short" },
              { id: "b", text: "It uses the wrong tense" },
              {
                id: "c",
                text: "It is a comma splice — a comma alone cannot join independent clauses",
              },
              { id: "d", text: "It needs an exclamation mark" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Comma splice",
                statement:
                  "Comma alone joining two independent clauses is still a run-on.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A comma without conjunction or semicolon does not fix the boundary.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(c)** It is a comma splice — a comma alone cannot join independent clauses",
            commonErrors: [
              "Thinking any punctuation fixes it — only specific marks work.",
            ],
          },
        },
        {
          id: "cile-u8-mech-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Fix this fragment by attaching it properly: 'Because it was recess. Everyone rushed out.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Fragment repair",
                statement: "Attach dependent fragments to independent clauses.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Because it was recess' is dependent — needs an independent clause.",
                working: "\\text{dependent}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Attach: 'Because it was recess, everyone rushed out.'",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Comma after fronted dependent clause.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Result is one complete complex sentence.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'Because it was recess, everyone rushed out.' — fragment absorbed into a complete complex sentence with comma.",
            commonErrors: [
              "Adding a subject to the fragment without restructuring — 'Because it was recess, they...' still needs the main clause attached.",
            ],
          },
        },
        {
          id: "cile-u8-mech-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "A paragraph of 5 sentences contains 1 fragment and 1 run-on. How many sentence-structure errors does it contain?",
          response: {
            type: "numeric",
            parts: [{ label: "Errors", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Error counting",
                statement: "Count each structural error type once.",
              },
            ],
            steps: [
              {
                reasoning: "1 fragment + 1 run-on = 2 errors.",
                working: "2",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "2",
            commonErrors: [
              "Counting sentences rather than errors — the question asks for error types.",
            ],
          },
        },
        {
          id: "cile-u8-mech-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does every complete sentence need?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Two clauses" },
              { id: "b", text: "An exclamation mark" },
              { id: "c", text: "A subject and a verb" },
              { id: "d", text: "At least ten words" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Complete sentence",
                statement: "Subject + verb + complete thought.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A complete sentence needs a subject and a finite verb expressing a full idea.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** A subject and a verb",
            commonErrors: [
              "Choosing (d) — one clause is enough for a complete sentence.",
            ],
          },
        },
        {
          id: "cile-u8-mech-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain 'paragraph unity' and how to test it.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Paragraph unity",
                statement: "One paragraph develops one main idea.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Test: does every sentence support the topic sentence's idea?",
                working: "\\text{relevance}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "If two ideas appear, split the paragraph or connect them logically.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Grammatical correctness alone is not enough — relevance matters.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Paragraph unity means every sentence develops the one main idea stated in the topic sentence; test by checking each sentence's relevance — split or merge if a second idea appears.",
            commonErrors: [
              "Checking only grammar — a grammatical paragraph can still lack unity.",
            ],
          },
        },
        {
          id: "cile-u8-mech-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A paragraph has 7 sentences: 1 topic sentence, 5 supporting sentences and 1 irrelevant sentence. How many sentences should be removed?",
          response: {
            type: "numeric",
            parts: [{ label: "To remove", answer: 1 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Unity fix",
                statement:
                  "Remove sentences that do not support the main idea.",
              },
            ],
            steps: [
              {
                reasoning: "The irrelevant sentence breaks unity — remove 1.",
                working: "1",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "1",
            commonErrors: [
              "Answering 0 — irrelevant content must go even if grammatical.",
            ],
          },
        },
        {
          id: "cile-u8-mech-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the BEST fix for 'I went home I was tired'?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "I went home because I was tired." },
              { id: "b", text: "Both (b) and (c) are correct" },
              { id: "c", text: "I went home; I was tired." },
              { id: "d", text: "I went home, I was tired." },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Run-on fix",
                statement:
                  "Subordination or semicolon both correctly separate the clauses.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(b) uses subordinator, (c) uses semicolon — both valid; (a) is a comma splice.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Both (b) and (c) are correct",
            commonErrors: ["Choosing (a) — comma splice is still a run-on."],
          },
        },
        {
          id: "cile-u8-mech-q15",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "A paragraph contains: 'The bell rang. Everyone rushed out. Because it was recess. It was fun.' Identify the error type and fix the paragraph.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Mechanics repair",
                statement:
                  "Fragment + unity errors need structural fixes, not just punctuation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Error 1: 'Because it was recess' is a fragment — dependent clause alone.",
                working: "\\text{fragment}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix: absorb it — 'Because it was recess, everyone rushed out when the bell rang.'",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Error 2: 'It was fun' is a new idea — breaks unity or needs integration.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix: integrate or split — 'The recess was fun.' as separate sentence/paragraph.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Result: complete sentences, one idea per paragraph.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Fragment 'Because it was recess' must attach to a main clause; 'It was fun' introduces a second idea needing integration or its own paragraph — e.g. 'Because it was recess, everyone rushed out when the bell rang. The break was fun.'",
            commonErrors: [
              "Punctuating the fragment with a period — that does not make it complete.",
            ],
          },
        },
        {
          id: "cile-u8-mech-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are proofreading a paragraph for sentence mechanics (fragments, run-ons, paragraph unity).",
          parts: [
            {
              label: "a",
              prompt:
                "Identify any fragments and explain why each is incomplete.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Identify any run-ons or comma splices and correct them.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Check paragraph unity — does every sentence support the main idea?",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Write a fully corrected version of one problematic sentence and justify each fix.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Mechanics proofreading",
                statement: "Fragments + run-ons + unity all require checking.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Fragments identified with correct reasons (missing subject/verb/main clause).",
                working: "\\text{fragments}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Diagnosis is accurate.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Run-ons/splices identified and corrected properly.",
                working: "\\text{run-ons}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Corrections use valid punctuation/conjunctions.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "Unity checked — relevance of each sentence assessed.",
                working: "\\text{unity}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Irrelevant sentences identified if present.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Corrected sentence is fully grammatical.",
                working: "\\text{fixed}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Each fix justified by rule.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Justification is clear and convincing.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) fragments diagnosed (b) run-ons corrected (c) unity assessed (d) corrected sentence + justified fixes",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Fragments diagnosed.",
                part: "a",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Missed.",
                part: "a",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Run-ons corrected.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Missed or comma splice kept.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Unity assessed.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Ignored.",
                part: "c",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Corrected sentence + justified fixes.",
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
              "In (b) 'fixing' run-ons with commas alone — comma splice remains an error.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cile-u8-accuracy-mechanics-notes",
      title: "Tense, agreement and mechanics — revision notes",
      summary:
        "Tense consistency, subject-verb agreement, fragments, run-ons and paragraph unity.",
      sections: [
        {
          heading: "Accuracy",
          body: "Hold tense; match verb to subject number ('team is', 'they were'); check pronoun case ('he and I', not 'me and him').",
        },
        {
          heading: "Sentence mechanics",
          body: "Fragments = incomplete (missing subject/verb). Run-ons = two clauses without punctuation. Fix with full stops, conjunctions or restructuring.",
        },
        {
          heading: "Paragraph unity",
          body: "One idea per paragraph. Unrelated sentences break unity — remove or relocate them.",
        },
      ],
    },
  ],
};
