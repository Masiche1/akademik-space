import type { Lesson } from "../../../types.ts";

export const lesson31: Lesson = {
  id: "oles-u3-lesson-3-1",
  code: "3-1",
  title: "Formal letters and emails",
  goal: "I CAN write formal letters and emails with correct layout and tone.",
  standards: ["1120 Writing: directed writing"],
  vocabulary: [
    {
      term: "Formal register",
      definition:
        "Polite, impersonal language used for official or professional writing.",
    },
    {
      term: "Salutation",
      definition: "The greeting at the start, e.g. 'Dear Sir or Madam'.",
    },
    {
      term: "Subject line",
      definition: "A short line in an email stating its purpose.",
    },
    {
      term: "Layout",
      definition:
        "The arrangement of address, date, greeting, body and closing.",
    },
    {
      term: "Purpose",
      definition:
        "The reason for writing — request, complaint, application, information.",
    },
  ],
  concepts: [
    {
      id: "oles-u3-layout",
      title: "Letter and email layout",
      skill: "Use the correct structure for formal correspondence.",
      lesson: {
        sections: [
          {
            heading: "Letter layout",
            body: "A formal letter has: your address (top right), date, recipient's address (left), salutation ('Dear Sir or Madam' if name unknown), body paragraphs, closing ('Yours faithfully' if unnamed, 'Yours sincerely' if named), your full name. Paragraphs are indented or blocked, never both.",
          },
          {
            heading: "Email layout",
            body: "An email needs: a clear subject line, an appropriate greeting, short paragraphs, a polite request or statement, and a formal closing with your name. Emails are less formal than letters but still professional — no slang, no emoji in formal contexts.",
          },
        ],
        keyFormulas: [
          {
            name: "Closing rule",
            statement:
              "Unknown name → Yours faithfully; known name → Yours sincerely.",
          },
        ],
        workedExample: {
          problem:
            "You write to 'The Manager, City Library' without a name. Which salutation and closing?",
          solution:
            "Salutation: 'Dear Sir or Madam'. Closing: 'Yours faithfully' — because you do not know the recipient's name.",
        },
      },
      questions: [
        {
          id: "oles-u3-ly-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which closing matches 'Dear Sir or Madam'?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Yours sincerely" },
              { id: "b", text: "Yours faithfully" },
              { id: "c", text: "Love" },
              { id: "d", text: "Best wishes" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Closing rule",
                statement: "Unnamed recipient → faithfully.",
              },
            ],
            steps: [
              {
                reasoning: "No name known → 'Yours faithfully'.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Yours faithfully",
          },
        },
        {
          id: "oles-u3-ly-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "List the parts of a formal letter in order.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Letter layout",
                statement:
                  "Address, date, recipient, salutation, body, closing, name.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Sender's address and date, recipient's address, salutation, body, closing, name.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Correct order given.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Your address → date → their address → salutation → body → closing → your name.",
          },
        },
        {
          id: "oles-u3-ly-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why the subject line matters in a formal email.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Subject line",
                statement: "States purpose before reading.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The subject line tells the reader the purpose at a glance.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "It helps the email be filed and prioritised correctly.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "A vague subject can get the email ignored or misrouted.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "It states the purpose immediately and helps the email be handled correctly.",
          },
        },
        {
          id: "oles-u3-ly-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Formal correspondence review.",
          parts: [
            {
              label: "a",
              prompt: "Name the parts of a formal letter.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "When do you use 'Yours faithfully'?",
              marks: 2,
            },
            {
              label: "c",
              prompt: "What does an email subject line do?",
              marks: 2,
            },
            {
              label: "d",
              prompt: "How is email register different from a letter?",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Correspondence",
                statement: "Correct layout and matching closing.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Addresses, date, salutation, body, closing, name.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "At least five correct parts.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Complete and ordered.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning:
                  "When the recipient's name is unknown ('Dear Sir or Madam').",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Correct condition.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "States the email's purpose before the body is read.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct function.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "Slightly less formal but still professional; no slang or emoji.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Correct contrast.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) letter parts (b) unknown name (c) states purpose (d) less formal, still professional",
            levels: [
              {
                level: "Level 2",
                marks: "1-3",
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
                marks: "1-2",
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
          id: "oles-u3-ly-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "You write 'Dear Ms Rahman' in your letter. The correct closing is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Yours faithfully" },
              { id: "b", text: "With love" },
              { id: "c", text: "Yours sincerely" },
              { id: "d", text: "Best wishes" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Closing rule",
                statement: "Named recipient → sincerely.",
              },
            ],
            steps: [
              {
                reasoning: "A known name pairs with 'Yours sincerely'.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Yours sincerely",
          },
        },
        {
          id: "oles-u3-ly-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Counting the parts: sender's address, date, recipient's address, salutation, body, closing, name. How many parts does a formal letter have?",
          response: { type: "numeric", parts: [{ label: "parts", answer: 7 }] },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Letter layout",
                statement:
                  "Address, date, recipient, salutation, body, closing, name.",
              },
            ],
            steps: [
              {
                reasoning: "Count the listed parts: 7.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Seven parts in the standard layout.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "7 parts",
          },
        },
        {
          id: "oles-u3-ly-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Where does the sender's address go in a formal letter?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Letter layout",
                statement: "Sender's address top right.",
              },
            ],
            steps: [
              {
                reasoning: "At the top right of the page.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Before the date and the recipient's address.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "Top right corner, before the date.",
          },
        },
        {
          id: "oles-u3-ly-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A formal email complaining to a company needs…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Slang and abbreviations" },
              { id: "b", text: "No subject line" },
              { id: "c", text: "Emoji and exclamation marks" },
              { id: "d", text: "A clear subject line and polite formal tone" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Email layout",
                statement: "Subject line + professional tone.",
              },
            ],
            steps: [
              {
                reasoning: "Formal emails need purpose and polish.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Subject line and polite formal tone",
          },
        },
        {
          id: "oles-u3-ly-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A formal letter is counted as: sender's address, date, recipient's address, salutation, closing, name — 6 single-line parts — plus 3 body paragraphs.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) single-line parts", answer: 6 },
              { label: "(b) body paragraphs", answer: 3 },
              { label: "(c) total parts", answer: 9 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Letter layout",
                statement: "Count every layout element.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Address, date, recipient, salutation, closing, name = 6.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "The body has 3 paragraphs.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "6 + 3 = 9 parts.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) 6 (b) 3 (c) 9",
          },
        },
        {
          id: "oles-u3-ly-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the difference between the layout of a formal letter and a formal email.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Letter vs email",
                statement: "Post layout vs subject line.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A letter needs full postal addresses, date and matching closing.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "An email replaces addresses with a subject line and greeting.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Emails are shorter with shorter paragraphs.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear contrast.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Letters use postal layout and closings; emails use a subject line, greeting and shorter paragraphs.",
          },
        },
        {
          id: "oles-u3-ly-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "If you know the recipient's name, the letter should close with…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Yours faithfully" },
              { id: "b", text: "Yours sincerely" },
              { id: "c", text: "With love" },
              { id: "d", text: "Cheers" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Closing rule",
                statement: "Named → sincerely.",
              },
            ],
            steps: [
              {
                reasoning: "'Yours sincerely' pairs with a named recipient.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Yours sincerely",
          },
        },
        {
          id: "oles-u3-ly-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "An email contains: subject line, greeting, 3 body paragraphs, closing and your name. How many labelled sections does it have?",
          response: {
            type: "numeric",
            parts: [{ label: "sections", answer: 6 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Email layout",
                statement: "Subject + greeting + body + closing + name.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Count: subject(1) + greeting(1) + paragraphs(3) + closing(1) + name(1).",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Total = 6 sections.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "6 sections",
          },
        },
        {
          id: "oles-u3-ly-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The body paragraphs of a formal letter should be…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "One word each" },
              { id: "b", text: "Centred on the page" },
              {
                id: "c",
                text: "Consistently indented or consistently blocked",
              },
              { id: "d", text: "Randomly indented" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Paragraph style",
                statement: "Consistent indentation.",
              },
            ],
            steps: [
              {
                reasoning: "Mixing styles looks untidy; pick one system.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(c)** Consistently indented or blocked",
          },
        },
        {
          id: "oles-u3-ly-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Why does correct layout matter for marks in directed writing?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Layout",
                statement: "Layout shows genre awareness.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Correct layout shows you know the conventions of the text type.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "A missing closing or salutation looks unfinished.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Layout demonstrates genre conventions and completeness, which examiners reward.",
          },
        },
        {
          id: "oles-u3-ly-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Correspondence layout practice set.",
          parts: [
            {
              label: "a",
              prompt: "Name the parts of a formal letter in order.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "When do you use 'Yours faithfully'?",
              marks: 2,
            },
            {
              label: "c",
              prompt: "What does an email subject line do?",
              marks: 2,
            },
            {
              label: "d",
              prompt: "How is an email's register different from a letter's?",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Correspondence",
                statement: "Correct layout and matching closing.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Sender's address, date, recipient's address, salutation, body, closing, name.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "At least five correct parts.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Complete and ordered.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning:
                  "When the recipient's name is unknown ('Dear Sir or Madam').",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Correct condition.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "States the email's purpose before the body is read.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct function.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "Slightly less formal but still professional; no slang or emoji.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Correct contrast.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) letter parts (b) unknown name (c) states purpose (d) less formal, still professional",
            levels: [
              {
                level: "Level 2",
                marks: "1-3",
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
                marks: "1-2",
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
          id: "oles-u3-ly-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "The 'salutation' is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The greeting at the start of a letter" },
              { id: "b", text: "The subject line" },
              { id: "c", text: "The signature only" },
              { id: "d", text: "The closing phrase" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Salutation",
                statement: "The opening greeting.",
              },
            ],
            steps: [
              {
                reasoning: "'Dear Sir or Madam' is the salutation.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** The greeting at the start",
          },
        },
      ],
    },
    {
      id: "oles-u3-tone",
      title: "Tone and register",
      skill: "Choose language that suits the reader and purpose.",
      lesson: {
        sections: [
          {
            heading: "Register scale",
            body: "Formal: 'I am writing to request...' Informal: 'Hi, just wondering if...' Most exam directed writing needs formal or semi-formal register. Match your language to the reader — a letter to a headteacher is formal; an email to a friend is informal.",
          },
          {
            heading: "Polite request language",
            body: "Use 'I would be grateful if', 'Could you please', 'I would like to', 'Thank you for your consideration'. Avoid demanding language like 'You must' or 'Send me'. Positive, courteous phrasing always scores better.",
          },
        ],
        keyFormulas: [
          {
            name: "Register",
            statement:
              "Formal reader → formal language; match tone to audience and purpose.",
          },
        ],
        workedExample: {
          problem:
            "Rewrite informally: 'I am writing to complain about the noise.'",
          solution:
            "Formal version is fine. Informal would be: 'I'm writing because the noise has been really bad lately.' Register follows the reader.",
        },
      },
      questions: [
        {
          id: "oles-u3-tr-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A letter of complaint to a company should use…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "No greeting at all" },
              { id: "b", text: "Shouting for emphasis" },
              { id: "c", text: "Formal, polite language" },
              { id: "d", text: "Slang and abbreviations" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Register",
                statement: "Match language to reader.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Complaints to companies need formal polite register.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Formal, polite language",
          },
        },
        {
          id: "oles-u3-tr-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Name two polite phrases for making a request in a formal letter.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Polite requests",
                statement: "'Could you please', 'I would be grateful'.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Any two: 'Could you please...', 'I would be grateful if...', 'I would like to request...'.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Both are polite and formal.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "e.g. 'Could you please...' and 'I would be grateful if...'",
          },
        },
        {
          id: "oles-u3-tr-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how to choose the right register for a piece of directed writing.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Register choice",
                statement: "Reader + purpose decide tone.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Identify who will read it — official, teacher, friend.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Identify the purpose — request, complaint, thanks, application.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Choose formal, semi-formal or informal language to match.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear method.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Reader + purpose → formal/semi-formal/informal register.",
          },
        },
        {
          id: "oles-u3-tr-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Tone and register review.",
          parts: [
            { label: "a", prompt: "What is register?", marks: 2 },
            {
              label: "b",
              prompt: "Name two formal request phrases.",
              marks: 2,
            },
            { label: "c", prompt: "How does purpose affect tone?", marks: 2 },
            {
              label: "d",
              prompt: "Why is polite phrasing important?",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Register",
                statement: "Match tone to reader and purpose; stay polite.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Register = the level of formality of language.",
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
                reasoning: "Any two polite formal phrases.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Both correct.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "A complaint needs firmness, a request needs courtesy — purpose shapes tone.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct link.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "Polite phrasing persuades and respects the reader; demands create resistance.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Explains effect.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Connects to marks.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) formality level (b) two phrases (c) purpose shapes tone (d) persuades reader",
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
          id: "oles-u3-tr-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which phrase is appropriate in a formal letter?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "whatever you like" },
              { id: "b", text: "Gimme the details…" },
              { id: "c", text: "I would be grateful if you could…" },
              { id: "d", text: "Send it now" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Polite requests",
                statement: "Courteous phrasing.",
              },
            ],
            steps: [
              {
                reasoning: "Only (a) is polite and formal.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** I would be grateful if you could…",
          },
        },
        {
          id: "oles-u3-tr-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "From this list — 'Could you please', 'I would be grateful', 'You must', 'Send me now' — how many are polite request phrases?",
          response: {
            type: "numeric",
            parts: [{ label: "polite phrases", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Polite requests",
                statement: "Courtesy, not demand.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Could you please' and 'I would be grateful' are polite; the other two are demands.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "2 phrases",
          },
        },
        {
          id: "oles-u3-tr-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Rewrite 'Send me the form' in formal language.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Register",
                statement: "Demand → polite request.",
              },
            ],
            steps: [
              {
                reasoning: "e.g. 'Could you please send me the form?'",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Polite phrasing replaces the demand.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "e.g. Could you please send me the form? / I would be grateful if you could send me the form.",
          },
        },
        {
          id: "oles-u3-tr-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Demanding language like 'You must' in a formal letter…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Is perfectly formal" },
              { id: "b", text: "Is required by examiners" },
              { id: "c", text: "Sounds rude and loses marks" },
              { id: "d", text: "Is completely neutral" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Register",
                statement: "Positive phrasing scores better.",
              },
            ],
            steps: [
              {
                reasoning: "Demands create resistance and poor register.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(c)** Sounds rude and loses marks",
          },
        },
        {
          id: "oles-u3-tr-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "You write four letters: to your headteacher, to a company, to a close friend, to your cousin.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) needing formal register", answer: 2 },
              { label: "(b) suited to informal register", answer: 2 },
              { label: "(c) total letters", answer: 4 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Register choice",
                statement: "Reader decides the tone.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Headteacher and company need formal register = 2.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Friend and cousin suit informal register = 2.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "2 + 2 = 4 letters.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) 2 (b) 2 (c) 4",
          },
        },
        {
          id: "oles-u3-tr-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how purpose changes the tone of a piece of writing, with examples.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Purpose and tone",
                statement: "Complaint needs firmness; request needs courtesy.",
              },
            ],
            steps: [
              {
                reasoning: "A complaint needs firm but polite language.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "A request needs courteous phrasing like 'Could you please'.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "A thank-you letter needs warmth and gratitude.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Purpose shapes the register.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Purpose sets the tone: complaint = firm, request = courteous, thanks = warm.",
          },
        },
        {
          id: "oles-u3-tr-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Semi-formal register best suits…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A teacher or club leader" },
              { id: "b", text: "No reader at all" },
              { id: "c", text: "Official government only" },
              { id: "d", text: "A best friend only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Register scale",
                statement: "Formal–semi-formal–informal.",
              },
            ],
            steps: [
              {
                reasoning: "Semi-formal fits familiar but respected readers.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** A teacher or club leader",
          },
        },
        {
          id: "oles-u3-tr-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "From this list — 'Hi', 'Dear Sir', 'Cheers', 'Yours faithfully' — how many are formal salutations or closings?",
          response: {
            type: "numeric",
            parts: [{ label: "formal items", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Register",
                statement: "Formal openers and closers.",
              },
            ],
            steps: [
              {
                reasoning: "'Dear Sir' is a formal salutation.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "'Yours faithfully' is a formal closing — total 2.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "2 items",
          },
        },
        {
          id: "oles-u3-tr-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "An email to a close friend should use…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Shouting for emphasis" },
              { id: "b", text: "Informal friendly language" },
              { id: "c", text: "No greeting at all" },
              { id: "d", text: "Formal legal language" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Register",
                statement: "Match tone to reader.",
              },
            ],
            steps: [
              {
                reasoning: "Friends receive informal, friendly language.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(b)** Informal friendly language",
          },
        },
        {
          id: "oles-u3-tr-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Why is positive, courteous phrasing more persuasive than demanding language?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Polite phrasing",
                statement: "Courtesy persuades.",
              },
            ],
            steps: [
              {
                reasoning:
                  "It respects the reader and makes them willing to help.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Demands create resistance and seem rude.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Courtesy wins cooperation; demands provoke resistance.",
          },
        },
        {
          id: "oles-u3-tr-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Tone and register practice set.",
          parts: [
            { label: "a", prompt: "What is register?", marks: 2 },
            {
              label: "b",
              prompt: "Name two formal request phrases.",
              marks: 2,
            },
            { label: "c", prompt: "How does purpose affect tone?", marks: 2 },
            {
              label: "d",
              prompt: "Why is polite phrasing important?",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Register",
                statement: "Match tone to reader and purpose; stay polite.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Register = the level of formality of language.",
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
                reasoning: "Any two polite formal phrases.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Both correct.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "A complaint needs firmness, a request needs courtesy — purpose shapes tone.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct link.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Polite phrasing persuades and respects the reader.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Demands create resistance.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Connects to marks.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) formality level (b) two phrases (c) purpose shapes tone (d) persuades reader",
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
          id: "oles-u3-tr-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "'I am writing to inform you that...' is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "An informal greeting" },
              { id: "b", text: "A formal opening" },
              { id: "c", text: "A closing phrase" },
              { id: "d", text: "A headline" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Formal openings",
                statement: "Standard letter openings.",
              },
            ],
            steps: [
              {
                reasoning: "This is a standard formal opening line.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** A formal opening",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "oles-u3-3-1-notes",
      title: "Formal letters — notes",
      summary: "Layout, closings and polite register.",
      sections: [
        {
          heading: "Layout",
          body: "Addresses, date, salutation, body, closing, name. 'Yours faithfully' for unknown names; 'Yours sincerely' for named recipients.",
        },
        {
          heading: "Register",
          body: "Match tone to reader and purpose. Use 'Could you please' and 'I would be grateful' — never demands.",
        },
      ],
    },
  ],
};
