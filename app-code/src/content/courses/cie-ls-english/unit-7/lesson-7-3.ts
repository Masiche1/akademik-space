import type { Lesson } from "../../../types.ts";

export const lesson73: Lesson = {
  id: "cile-u7-lesson-7-3",
  code: "7-3",
  title: "Transactional writing: drafting and proofreading",
  goal: "I CAN draft, revise and proofread transactional texts for clarity, accuracy and appropriateness.",
  standards: ["0861 Writing: drafting and editing"],
  vocabulary: [
    {
      term: "Draft",
      definition: "A first version of a text, before revision.",
    },
    {
      term: "Revision",
      definition:
        "Improving content, structure and clarity — the 'big picture' edits.",
    },
    {
      term: "Proofreading",
      definition:
        "Checking for errors — spelling, punctuation, grammar — the 'detail' pass.",
    },
    {
      term: "Tone check",
      definition: "Ensuring the register matches the audience and purpose.",
    },
    {
      term: "Redundancy",
      definition: "Unnecessary repetition or wordiness that weakens clarity.",
    },
    {
      term: "Register slip",
      definition:
        "Accidentally using informal language in a formal text (or vice versa).",
    },
  ],
  concepts: [
    {
      id: "cile-u7-drafting-revising",
      title: "Drafting and revising",
      skill:
        "Write a first draft, then revise for content, structure, clarity and audience appropriateness.",
      lesson: {
        sections: [
          {
            heading: "The writing process",
            body: "1. **Plan**: purpose, audience, key points.\n2. **Draft**: get it down — don't worry about perfection.\n3. **Revise**: improve content, structure, clarity, tone.\n4. **Proofread**: check spelling, punctuation, grammar.\n5. **Final check**: read aloud — does it sound right?",
          },
          {
            heading: "Revision checklist",
            body: "- Does it achieve the purpose?\n- Is the audience addressed appropriately?\n- Is the structure logical?\n- Is every sentence clear?\n- Is the tone consistent?\n- Are there any redundant words?",
          },
          {
            heading: "Common revision fixes",
            body: "- Cut filler: 'I just wanted to say that...' → delete.\n- Replace weak verbs: 'is' → 'demonstrates', 'provides'.\n- Combine choppy sentences: 'It is hot. It is sunny.' → 'It is hot and sunny.'\n- Check register: no slang in formal texts.",
          },
        ],
        keyFormulas: [
          {
            name: "Writing process",
            statement:
              "Plan → draft → revise (content/structure/clarity) → proofread (errors) → final check.",
          },
        ],
        workedExample: {
          problem:
            "Draft: 'I am writing to you because I want to tell you that the trip is on Friday.' Revise.",
          solution:
            "'I am writing to confirm that the trip is on Friday.' — removes filler ('because I want to tell you that') and strengthens the verb ('confirm').",
        },
      },
      questions: [
        {
          id: "cile-u7-draft-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the difference between revision and proofreading?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Revision improves content and structure; proofreading checks for errors",
              },
              { id: "b", text: "They are the same" },
              { id: "c", text: "Proofreading comes first" },
              { id: "d", text: "Revision is only for spelling" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Revision vs proofreading",
                statement:
                  "Revision = big-picture improvements; proofreading = error-checking.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Revision addresses content/structure/clarity; proofreading addresses mechanics.",
                working: "\\text{content vs mechanics}",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(a)** Revision improves content and structure; proofreading checks for errors",
            commonErrors: ["Choosing (a) — they are distinct stages."],
          },
        },
        {
          id: "cile-u7-draft-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is it important not to worry about perfection in the first draft?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Drafting",
                statement:
                  "Perfectionism blocks writing — drafts exist to be improved.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Trying to perfect while drafting prevents ideas from flowing.",
                working: "\\text{flow}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "The draft is a starting point — revision comes later.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Perfectionism during drafting blocks the flow of ideas — the draft is meant to be rough so that revision can improve it systematically.",
            commonErrors: [
              "Saying 'it is lazy' — drafting first is efficient, not lazy.",
            ],
          },
        },
        {
          id: "cile-u7-draft-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student's draft reads: 'I am writing to you because I want to tell you that the computer in the library is broken and it has been broken for a really long time and nobody has fixed it yet.' Revise for conciseness and clarity.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Conciseness",
                statement:
                  "Remove filler and redundancy; state the point directly.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Problem: 'because I want to tell you that' is filler.",
                working: "\\text{filler}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Problem: 'really long time' is vague — specify.",
                working: "\\text{vague}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix: 'I am writing to report that the library computer has been out of service for three weeks.'",
                working: "\\text{concise}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Result: clear, specific, professional.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'I am writing to report that the library computer has been out of service for three weeks. I would appreciate assistance in resolving this issue.' — filler removed, time specified, request clear.",
            commonErrors: [
              "Keeping 'really' or 'a long time' — vague intensifiers weaken precision.",
            ],
          },
        },
        {
          id: "cile-u7-draft-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You have written a draft of a transactional text (letter, email or report).",
          parts: [
            {
              label: "a",
              prompt: "Identify two weaknesses in the draft.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Rewrite one weak sentence to improve it.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain what revision technique you used.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "List two things you would check in proofreading.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Revision and proofreading",
                statement: "Identify weaknesses → fix them → verify mechanics.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Two valid weaknesses identified (clarity, tone, structure, redundancy).",
                working: "\\text{weaknesses}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Weaknesses accurately described.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Rewrite improves clarity/conciseness/tone.",
                working: "\\text{rewrite}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Rewrite is noticeably better.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Rewrite is correct.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Revision technique identified accurately.",
                working: "\\text{technique}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Explanation is clear.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "Two proofreading checks listed (spelling, punctuation, grammar, register).",
                working: "\\text{checks}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Checks are relevant.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) two weaknesses (b) improved rewrite (c) technique explained (d) two proofreading checks",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Two valid weaknesses.",
                part: "a",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "a" },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Noticeably improved rewrite.",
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
                descriptor: "Technique explained.",
                part: "c",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "c" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Two relevant checks.",
                part: "d",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Missing.",
                part: "d",
              },
            ],
            commonErrors: [
              "In (d) listing revision tasks (like 'improve clarity') rather than proofreading checks (spelling, punctuation).",
            ],
          },
        },
        {
          id: "cile-u7-draft-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the FIRST step in the writing process?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Plan" },
              { id: "b", text: "Revise" },
              { id: "c", text: "Draft" },
              { id: "d", text: "Proofread" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Writing process",
                statement: "Plan → draft → revise → proofread → final check.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Planning (purpose, audience, key points) precedes drafting.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Plan",
            commonErrors: [
              "Choosing (c) — drafting before planning produces unfocused text.",
            ],
          },
        },
        {
          id: "cile-u7-draft-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is it better to write a rough draft before revising?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Drafting",
                statement:
                  "Getting ideas down first separates content generation from refinement.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Drafting captures ideas without the pressure of perfection.",
                working: "\\text{capture}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Revision then improves what exists — editing a blank page is impossible.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "A rough draft gets ideas onto the page without perfection pressure; revision then improves content and structure — you cannot edit what does not exist.",
            commonErrors: [
              "Saying drafts are 'wasted effort' — they are the raw material revision works on.",
            ],
          },
        },
        {
          id: "cile-u7-draft-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The writing process has these stages: plan, draft, revise, proofread, final check. How many stages does it have?",
          response: {
            type: "numeric",
            parts: [{ label: "Stages", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Writing process",
                statement: "Five stages from planning to final check.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Count: plan(1), draft(2), revise(3), proofread(4), final check(5).",
                working: "5",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "5",
            commonErrors: [
              "Counting 4 — merging revise and proofread, which are distinct.",
            ],
          },
        },
        {
          id: "cile-u7-draft-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which task belongs to REVISION rather than proofreading?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Restructuring paragraphs for better flow" },
              { id: "b", text: "Fixing a spelling mistake" },
              { id: "c", text: "Adding a missing comma" },
              { id: "d", text: "Correcting subject-verb agreement" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Revision vs proofreading",
                statement:
                  "Revision = big-picture improvements; proofreading = surface errors.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Restructuring affects content and organisation — revision, not error-checking.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Restructuring paragraphs for better flow",
            commonErrors: [
              "Choosing (a) or (c) — spelling and punctuation are proofreading.",
            ],
          },
        },
        {
          id: "cile-u7-draft-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Revise this draft sentence: 'I just wanted to write to you because I am writing to say that the meeting is on Tuesday.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Revision fixes",
                statement: "Cut filler and strengthen weak verbs.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Cut filler: 'I just wanted to write to you because I am writing to say that' → delete.",
                working: "\\text{filler}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Strengthen 'is': 'confirms', 'states', 'notes'.",
                working: "\\text{verb}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Result is concise and direct.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Meaning preserved — revision sharpens, not changes.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'The meeting is confirmed for Tuesday.' — or 'I am writing to confirm that the meeting is on Tuesday.'",
            commonErrors: [
              "Keeping 'wanted to' or 'just' — hedging weakens transactional writing.",
            ],
          },
        },
        {
          id: "cile-u7-draft-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "A draft has 12 sentences. Revision removes 4 redundant ones. How many sentences remain?",
          response: {
            type: "numeric",
            parts: [{ label: "Sentences remaining", answer: 8 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Redundancy",
                statement: "Removing filler strengthens clarity.",
              },
            ],
            steps: [
              {
                reasoning: "12 - 4 = 8 sentences.",
                working: "12-4=8",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "8",
            commonErrors: [
              "Answering 4 — that counts the removed sentences, not what remains.",
            ],
          },
        },
        {
          id: "cile-u7-draft-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the best fix for 'It is hot. It is sunny.'?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It is hot. It is sunny. It is nice." },
              { id: "b", text: "Hot sunny." },
              { id: "c", text: "The weather exists." },
              { id: "d", text: "It is hot and sunny." },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Combining sentences",
                statement: "Merge choppy sentences sharing a subject.",
              },
            ],
            steps: [
              {
                reasoning:
                  "One subject ('it') with two complements combines smoothly with 'and'.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** It is hot and sunny.",
            commonErrors: [
              "Choosing (c) — combining should not destroy grammar.",
            ],
          },
        },
        {
          id: "cile-u7-draft-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "What does a 'tone check' during revision involve?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Tone check",
                statement:
                  "Ensuring register matches audience and purpose throughout.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Identify the intended register — formal, informal, persuasive.",
                working: "\\text{target}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Scan for register slips — slang in formal text, stiffness in informal.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Ensure tone stays consistent — no drifting between registers.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "A tone check confirms the register matches the audience and purpose — scanning for slips (slang in formal writing) and ensuring consistency throughout.",
            commonErrors: [
              "Checking only the opening — tone slips often appear mid-text.",
            ],
          },
        },
        {
          id: "cile-u7-draft-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A draft has 5 paragraphs. Two of them each contain two unrelated ideas and should be split. How many paragraphs should the revised version have?",
          response: {
            type: "numeric",
            parts: [{ label: "Paragraphs after revision", answer: 7 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Paragraph unity",
                statement: "One idea per paragraph — mixed ideas must split.",
              },
            ],
            steps: [
              {
                reasoning:
                  "5 + 2 = 7 paragraphs (each mixed paragraph splits into two).",
                working: "5+2=7",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "7",
            commonErrors: ["Answering 4 — merging instead of splitting."],
          },
        },
        {
          id: "cile-u7-draft-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which verb is weakest and should be strengthened in revision?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "provides" },
              { id: "b", text: "is" },
              { id: "c", text: "confirms" },
              { id: "d", text: "demonstrates" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Strong verbs",
                statement:
                  "Weak verbs like 'is' can be replaced by precise alternatives.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Is' carries minimal meaning — 'demonstrates', 'confirms' are stronger.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** is",
            commonErrors: [
              "Choosing (a) — 'demonstrates' is already a strong verb.",
            ],
          },
        },
        {
          id: "cile-u7-draft-q15",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "Revise this paragraph for clarity, concision and tone: 'I am just writing to you because I wanted to say that the deadline might maybe need to be extended if that is at all possible.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Full revision",
                statement:
                  "Remove hedging, filler and weak phrasing; keep meaning.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Cut filler: 'I am just writing to you because I wanted to say that'.",
                working: "\\text{filler}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Remove hedging: 'might maybe', 'if that is at all possible'.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Strengthen the request: 'I request an extension to the deadline.'",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Keep formal transactional tone.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Result is concise, direct, appropriate.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'I am writing to request an extension to the deadline.' — concise, direct, appropriately formal.",
            commonErrors: [
              "Removing the request along with the filler — revision must preserve the purpose.",
            ],
          },
        },
        {
          id: "cile-u7-draft-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are drafting and revising a short transactional text (email, letter or report) on a task of your choice.",
          parts: [
            {
              label: "a",
              prompt: "Plan: state purpose, audience and three key points.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Write a rough first draft (5-6 sentences).",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Revise: identify two changes you made for clarity or structure and explain each.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Proofread checklist: list three final checks you would run.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Writing process",
                statement:
                  "Plan → draft → revise → proofread — each stage has distinct goals.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Purpose, audience and key points all stated.",
                working: "\\text{plan}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Plan is appropriate to the task.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Draft covers the planned points.",
                working: "\\text{draft}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Draft is readable as a first attempt.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Two genuine revisions identified and explained.",
                working: "\\text{revision}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Explanations show understanding of the fixes.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "Three proofreading checks listed (spelling, punctuation, grammar).",
                working: "\\text{proofread}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Checks are specific and actionable.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Checklist reflects the final-check routine.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) purpose+audience+points (b) readable draft (c) two explained revisions (d) three specific proofreading checks",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Complete plan.",
                part: "a",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Missing elements.",
                part: "a",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Readable draft.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Incomplete.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Explained revisions.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Unexplained.",
                part: "c",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Specific proofreading checklist.",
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
              "In (c) listing proofreading fixes as 'revision' — revision is content/structure, not surface errors.",
            ],
          },
        },
      ],
    },
    {
      id: "cile-u7-common-errors",
      title: "Common transactional errors",
      skill:
        "Identify and correct common errors in transactional writing — register slips, vague requests, missing conventions.",
      lesson: {
        sections: [
          {
            heading: "Frequent mistakes",
            body: "- **Register slip**: 'Hey' in a formal letter; 'Yours faithfully' to a friend.\n- **Vague request**: 'do something about it' — must be specific.\n- **Missing conventions**: no subject line, wrong sign-off, no date.\n- **Excessive apology**: 'Sorry sorry sorry' — one apology suffices.\n- **Buried purpose**: request appears at the end — move it up.",
          },
          {
            heading: "Register slip examples",
            body: "- Formal → informal error: 'I am writing to inform you that your application has been received' → 'Just letting you know your app came through!'\n- Informal → formal error: 'Yo, what's up?' → 'Dear Ms Khan, I hope this email finds you well.'",
          },
          {
            heading: "Final check routine",
            body: "1. Read aloud — does it sound right?\n2. Check register — right tone for audience?\n3. Check conventions — all required elements present?\n4. Check clarity — would a stranger understand?",
          },
        ],
        keyFormulas: [
          {
            name: "Error checklist",
            statement:
              "Register + conventions + clarity + purpose = error-free transactional text.",
          },
        ],
        workedExample: {
          problem:
            "Email with errors: 'Hey Ms Khan, sorry to bother you but could you maybe extend the deadline? Thanks!' — identify issues.",
          solution:
            "Issues: 'Hey' (informal), excessive apology, hedging ('maybe'), vague deadline request. Fix: 'Dear Ms Khan, I am writing to request an extension on the assignment deadline. I would appreciate your consideration. Kind regards, [Name]'",
        },
      },
      questions: [
        {
          id: "cile-u7-errors-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is a 'register slip'?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Using the wrong level of formality for the audience",
              },
              { id: "b", text: "A punctuation error" },
              { id: "c", text: "A spelling mistake" },
              { id: "d", text: "A factual error" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Register slip",
                statement: "Informal language in formal text or vice versa.",
              },
            ],
            steps: [
              {
                reasoning: "Register slip = formality mismatch.",
                working: "\\text{formality}",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(a)** Using the wrong level of formality for the audience",
            commonErrors: [
              "Choosing (a) — register is about tone, not spelling.",
            ],
          },
        },
        {
          id: "cile-u7-errors-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is 'do something about it' an ineffective request?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Specificity",
                statement:
                  "Vague requests cannot be acted on — the reader does not know what is wanted.",
              },
            ],
            steps: [
              {
                reasoning: "Vague requests give no actionable information.",
                working: "\\text{not actionable}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Specific requests tell the reader exactly what to do.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'Do something about it' is vague — the reader does not know what action is expected. Effective requests specify what, when and how.",
            commonErrors: [
              "Saying 'it is rude' — the problem is clarity, not politeness.",
            ],
          },
        },
        {
          id: "cile-u7-errors-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Identify three errors in this email and suggest corrections: 'hey, the thing is broken again. can u fix it? thx'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Error identification",
                statement:
                  "Register, clarity and conventions must all be correct.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Error 1: 'hey', 'u', 'thx' — informal abbreviations for formal context.",
                working: "\\text{abbreviations}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Error 2: 'the thing' is vague — specify what is broken.",
                working: "\\text{vague}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Error 3: 'fix it' is an unclear request — specify what action.",
                working: "\\text{unclear}",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Corrections provided.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Errors: informal abbreviations ('hey', 'u', 'thx'), vague reference ('the thing'), unclear request ('fix it'). Correct: 'Dear Ms Khan, I am writing to report that the library computer is not functioning. I would appreciate assistance in resolving this. Kind regards, [Name]'",
            commonErrors: [
              "Missing one error — check register, clarity AND conventions.",
            ],
          },
        },
        {
          id: "cile-u7-errors-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are proofreading a transactional text for errors.",
          parts: [
            { label: "a", prompt: "Identify a register error.", marks: 2 },
            { label: "b", prompt: "Identify a clarity error.", marks: 2 },
            {
              label: "c",
              prompt: "Identify a convention error (missing element).",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Suggest corrections for all three.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Proofreading",
                statement:
                  "Register, clarity and conventions are the three main error categories.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Register error identified (informal in formal or vice versa).",
                working: "\\text{register}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Specific example given.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Clarity error identified (vague, ambiguous).",
                working: "\\text{clarity}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Specific example given.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "Convention error identified (missing subject, sign-off, date).",
                working: "\\text{convention}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Specific example given.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Corrections provided for all three.",
                working: "\\text{corrections}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Corrections are accurate.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Corrections maintain meaning.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) register error + example (b) clarity error + example (c) convention error + example (d) accurate corrections",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Register error identified.",
                part: "a",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "a" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Clarity error identified.",
                part: "b",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "b" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Convention error identified.",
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
              "Identifying the same error type three times — need register, clarity AND convention.",
            ],
          },
        },
        {
          id: "cile-u7-errors-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is an example of a register slip?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "'Hey' used in a formal letter" },
              { id: "b", text: "A missing comma" },
              { id: "c", text: "A spelling error" },
              { id: "d", text: "A wrong date" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Register slip",
                statement:
                  "Informal language appearing in a formal text (or vice versa).",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Hey' is informal register misplaced in formal correspondence.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** 'Hey' used in a formal letter",
            commonErrors: [
              "Choosing (a) or (d) — punctuation and spelling are proofreading errors, not register.",
            ],
          },
        },
        {
          id: "cile-u7-errors-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is 'buried purpose' — putting the request at the end of a letter — considered an error?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Purpose placement",
                statement:
                  "Transactional texts must state their purpose early.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Readers decide whether to continue based on the opening — a buried request may never be reached.",
                working: "\\text{attention}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Early purpose frames all following reasons and evidence.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "A buried purpose risks the reader never finding the request; stating purpose first orients the reader and frames the reasons and evidence that follow.",
            commonErrors: [
              "Saying it is 'rude' — the problem is clarity and structure, not politeness.",
            ],
          },
        },
        {
          id: "cile-u7-errors-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Read this email opening: 'Hey Ms Khan, sorry sorry, could you maybe extend the deadline? Thanks!' How many DISTINCT error types does it contain?",
          response: {
            type: "numeric",
            parts: [
              { label: "Error types", answer: 4 },
              { label: "Apology instances", answer: 2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Error types",
                statement:
                  "Count categories (register, excessive apology, hedging, vague request), not individual words.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Error types: informal 'Hey' (register), double apology (excessive apology), 'maybe' (hedging), vague 'extend the deadline' without specifics (vague request) = 4 types.",
                working: "4",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "'Sorry' appears twice = 2 apology instances.",
                working: "2",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "4 error types, 2 apology instances",
            commonErrors: [
              "Counting each word as a separate error — count error CATEGORIES.",
            ],
          },
        },
        {
          id: "cile-u7-errors-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the correct way to handle excessive apology in a formal email?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Use one brief apology at most, then state the request",
              },
              { id: "b", text: "Apologise in every paragraph" },
              { id: "c", text: "Remove all apologies" },
              { id: "d", text: "Keep all apologies — politeness matters" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Apology limits",
                statement:
                  "One brief apology suffices — repeated apology weakens the request.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A single polite acknowledgement maintains professionalism without undermining confidence.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(a)** Use one brief apology at most, then state the request",
            commonErrors: [
              "Choosing (a) — repeated apology reads as weakness, not politeness.",
            ],
          },
        },
        {
          id: "cile-u7-errors-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Identify and correct ALL errors in this email: 'Hey, the trip was great! Anyway can you sort the permission slip? Cheers'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Error correction",
                statement: "Check register, clarity and conventions together.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Error 1: 'Hey' and 'Cheers' — informal register for what appears to be a formal context.",
                working: "\\text{register}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Error 2: 'sort the permission slip' — vague; what action is needed?",
                working: "\\text{vague}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Error 3: no clear purpose stated — reader must guess.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Correction: 'Dear Ms Khan, I am writing to request that you sign and return the permission slip for Friday's trip. Kind regards, [Name]'",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Errors: informal register ('Hey', 'Cheers'), vague request ('sort'), missing purpose. Corrected: 'Dear Ms Khan, I am writing to request that you sign and return the permission slip for Friday's trip. Kind regards, [Name]'",
            commonErrors: [
              "Fixing only the greeting while leaving the vague request.",
            ],
          },
        },
        {
          id: "cile-u7-errors-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "A flawed text contains 4 distinct error types: register slip, vague request, missing sign-off and excessive apology. How many corrections are needed?",
          response: {
            type: "numeric",
            parts: [{ label: "Corrections", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Corrections",
                statement: "Each distinct error type requires one fix.",
              },
            ],
            steps: [
              {
                reasoning: "4 error types = 4 corrections.",
                working: "4",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "4",
            commonErrors: [
              "Answering the number of error INSTANCES rather than types — fix each category once.",
            ],
          },
        },
        {
          id: "cile-u7-errors-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is a missing CONVENTION rather than a register or clarity error?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A vague request" },
              { id: "b", text: "No date on a formal letter" },
              { id: "c", text: "Using 'stuff' instead of 'items'" },
              { id: "d", text: "Slang in the body" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Conventions",
                statement:
                  "Required formal elements: date, addresses, salutation, sign-off.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The date is a required layout element — its absence is a convention error.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** No date on a formal letter",
            commonErrors: [
              "Choosing (a) or (d) — word choice and slang are register issues.",
            ],
          },
        },
        {
          id: "cile-u7-errors-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the four-step final check routine for transactional writing.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Final check",
                statement: "Read aloud → register → conventions → clarity.",
              },
            ],
            steps: [
              {
                reasoning: "Step 1: read aloud — does it sound right?",
                working: "\\text{aloud}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Step 2: check register matches audience.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Steps 3-4: verify conventions present and clarity for a stranger.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Read aloud for naturalness; check register suits the audience; verify all conventions (date, addresses, sign-off) are present; confirm a stranger could understand the purpose.",
            commonErrors: [
              "Only checking spelling — the routine covers more than proofreading.",
            ],
          },
        },
        {
          id: "cile-u7-errors-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A formal letter requires 5 elements: sender's address, date, recipient's address, salutation and sign-off. A draft contains only 3 of them. How many are missing?",
          response: {
            type: "numeric",
            parts: [{ label: "Missing elements", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Letter conventions",
                statement: "All required layout elements must be present.",
              },
            ],
            steps: [
              {
                reasoning: "5 - 3 = 2 missing elements.",
                working: "5-3=2",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "2",
            commonErrors: [
              "Answering 5 — the question asks how many are missing, not the total.",
            ],
          },
        },
        {
          id: "cile-u7-errors-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which error is a CONVENTION error rather than register or clarity?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "'Hey' instead of 'Dear'" },
              { id: "b", text: "An unclear request" },
              { id: "c", text: "A missing subject line on an email" },
              { id: "d", text: "'Yours faithfully' sent to a named friend" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Convention error",
                statement:
                  "Missing required formal elements — subject line, date, sign-off.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The subject line is a required email convention; its absence is a convention error.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** A missing subject line on an email",
            commonErrors: [
              "Choosing (a) or (b) — wrong greeting/sign-off pairs are register errors.",
            ],
          },
        },
        {
          id: "cile-u7-errors-q15",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "Correct this email fully: 'Hiya, sorry to bother u but the deadline is impossible, can u extend it? ta'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Full correction",
                statement:
                  "Fix register, excessive apology, vague request and missing conventions together.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Register: 'Hiya', 'u', 'ta' → formal greeting and sign-off.",
                working: "\\text{register}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Apology: 'sorry to bother u' → at most one brief apology or none.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Vague request: 'extend it' → specify which deadline and desired timeframe.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Add conventions: greeting, clear purpose, sign-off.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Result is formal, specific, conventionally complete.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'Dear Ms Khan, I am writing to request an extension to the assignment deadline, as the current date is unachievable alongside my other commitments. I would appreciate your consideration. Kind regards, [Name]'",
            commonErrors: [
              "Fixing register but keeping 'extend it' vague — specify WHICH deadline and why.",
            ],
          },
        },
        {
          id: "cile-u7-errors-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are proofreading a transactional text containing deliberate errors (register slips, vague requests, missing conventions, excessive apology).",
          parts: [
            {
              label: "a",
              prompt: "Identify three distinct errors and name each type.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Correct each error you identified.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain why each correction improves the text.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "List the remaining final-check steps you would still run.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Proofreading",
                statement: "Identify → correct → justify → final check.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Three distinct errors correctly identified and typed.",
                working: "\\text{identify}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Error types span at least two categories.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Each identified error corrected accurately.",
                working: "\\text{correct}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Corrections preserve original meaning.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "Each correction justified — why it improves the text.",
                working: "\\text{justify}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Justifications are specific, not generic.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "Remaining checks listed (tone consistency, conventions completeness, clarity).",
                working: "\\text{checks}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Checks are specific and appropriate.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Checklist reflects the full final-check routine.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) three typed errors (b) accurate corrections (c) specific justifications (d) remaining final checks",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Three typed errors.",
                part: "a",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Missing or misidentified.",
                part: "a",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Accurate corrections.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Wrong or missing.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Specific justifications.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Generic.",
                part: "c",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Complete remaining checks.",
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
              "In (d) repeating checks already done instead of listing remaining ones.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cile-u7-drafting-errors-notes",
      title: "Drafting and proofreading — revision notes",
      summary:
        "Writing process, revision techniques, common errors and final checks.",
      sections: [
        {
          heading: "Writing process",
          body: "Plan → draft (don't perfect) → revise (content/structure/clarity) → proofread (errors) → final check (read aloud).",
        },
        {
          heading: "Common errors",
          body: "Register slips, vague requests, missing conventions, excessive apology, buried purpose. Check all three: register, clarity, conventions.",
        },
        {
          heading: "Final check",
          body: "Read aloud — does it sound right? Check register, conventions, clarity. Would a stranger understand?",
        },
      ],
    },
  ],
};
