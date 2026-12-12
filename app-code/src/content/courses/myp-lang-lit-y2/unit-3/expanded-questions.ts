import type {
  Difficulty,
  MarkPrinciple,
  MarkStep,
  Question,
  QuestionPart,
  TextExtract,
} from "../../../types.ts";

type PrincipleInput = Pick<MarkPrinciple, "kind" | "name" | "statement">;
type StepInput = Pick<MarkStep, "reasoning" | "marks" | "markCode"> &
  Partial<Pick<MarkStep, "part" | "evidence" | "working">>;

const principle = (
  kind: MarkPrinciple["kind"],
  name: string,
  statement: string,
): PrincipleInput => ({ kind, name, statement });
const letter = (index: number): string => String.fromCharCode(97 + index);

const MCQ_SPECIAL =
  /all of the (above|these)|none of the (above|these)|none of these|\b[abcd]\s+and\s+[abcd]\b/i;
const mcqSeed = (s: string): number => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};
const mcqOrder = (texts: readonly string[], seed: string): number[] | null => {
  if (texts.some((t) => MCQ_SPECIAL.test(t))) return null;
  let a = mcqSeed(seed);
  const rnd = () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const order = texts.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order.every((v, i) => v === i) && order.length > 1
    ? [order[1], order[0], ...order.slice(2)]
    : order;
};
const letterOf = (i: number): string => String.fromCharCode(97 + i);
const letterMapOf = (order: number[]): Record<string, string> =>
  Object.fromEntries(order.map((oldI, pos) => [letterOf(oldI), letterOf(pos)]));
const remapLetters = (s: string, map: Record<string, string> | null): string =>
  map
    ? s.replace(/\(([abcd])\)/g, (m, L) => (map[L] ? "(" + map[L] + ")" : m))
    : s;

const mcq = (
  id: string,
  difficulty: Difficulty,
  stem: string,
  choices: [string, string, string, string],
  correct: number,
  principle: PrincipleInput,
  reasoning: string,
  finalAnswer: string,
  extract?: TextExtract,
  markCode: MarkStep["markCode"] = "A",
): Question => {
  const __o = mcqOrder(choices, id);
  const __choices = (__o ? __o.map((i) => choices[i]) : choices) as [
    string,
    string,
    string,
    string,
  ];
  const __correct = __o ? __o.indexOf(correct) : correct;
  const __lmap = __o ? letterMapOf(__o) : null;
  return {
    id,
    difficulty,
    totalMarks: 1,
    ...(extract ? { extract } : {}),
    stem,
    response: {
      type: "mcq",
      choices: __choices.map((text, index) => ({ id: letter(index), text })),
      correctChoiceId: letter(__correct),
    },
    markscheme: {
      principles: [principle],
      steps: [
        { reasoning: remapLetters(reasoning, __lmap), marks: 1, markCode },
      ],
      finalAnswer: remapLetters(finalAnswer, __lmap),
    },
  };
};

const numeric = (
  id: string,
  difficulty: Difficulty,
  stem: string,
  answer: number,
  principle: PrincipleInput,
  reasoning: string,
  finalAnswer: string,
  extract?: TextExtract,
): Question => ({
  id,
  difficulty,
  totalMarks: 1,
  ...(extract ? { extract } : {}),
  stem,
  response: { type: "numeric", parts: [{ label: "Answer", answer }] },
  markscheme: {
    principles: [principle],
    steps: [
      {
        reasoning,
        marks: 1,
        markCode: reasoning.startsWith("Criterion D")
          ? "D"
          : reasoning.startsWith("Criterion C")
            ? "C"
            : reasoning.startsWith("Criterion B")
              ? "B"
              : "A",
      },
    ],
    finalAnswer,
  },
});

const open = (
  id: string,
  difficulty: Difficulty,
  totalMarks: number,
  stem: string,
  principle: PrincipleInput,
  steps: StepInput[],
  finalAnswer: string,
  extract?: TextExtract,
  parts?: QuestionPart[],
): Question => ({
  id,
  difficulty,
  totalMarks,
  ...(extract ? { extract } : {}),
  stem,
  ...(parts ? { parts } : {}),
  response: { type: "open" },
  markscheme: { principles: [principle], steps, finalAnswer },
});

export const audiencePurposeQuestions: Question[] = [
  mcq(
    "mll2-u3-audience-purpose-q5",
    "foundation",
    "What are the four main purposes of texts?",
    [
      "Read, write, speak, listen",
      "Inform, persuade, entertain, express",
      "Begin, middle, end, title",
      "Fact, opinion, theme, plot",
    ],
    1,
    principle(
      "definition",
      "Text purposes",
      "Texts inform, persuade, entertain or express.",
    ),
    "Criterion A (Analysing): inform/persuade/entertain/express — (b).",
    "**(b)** Inform, persuade, entertain, express",
  ),
  numeric(
    "mll2-u3-audience-purpose-q6",
    "foundation",
    "How many purposes can you identify in this advertisement?",
    3,
    principle(
      "technique",
      "Multiple purposes",
      "Texts often combine purposes.",
    ),
    "Criterion A (Analysing): it informs (details), persuades (buy now) and entertains (catchy slogan) — 3.",
    "3",
    {
      title: "The Ad",
      author: "Written for Akademik Space",
      text: "Meet the new AeroBar — light, fast and delicious. Available now in three flavours!",
    },
  ),
  mcq(
    "mll2-u3-audience-purpose-q7",
    "core",
    "Which register is most appropriate for a letter to a headteacher?",
    ["Very casual", "Formal and polite", "Slang-heavy", "Text-message style"],
    1,
    principle(
      "technique",
      "Register",
      "Register is the level of formality matched to audience.",
    ),
    "Criterion C (Producing text): formal and polite suits a headteacher — (b).",
    "**(b)** Formal and polite",
    undefined,
    "C",
  ),
  open(
    "mll2-u3-audience-purpose-q8",
    "core",
    2,
    "Identify the audience and purpose of this text.",
    principle(
      "technique",
      "Audience and purpose",
      "Ask who it is for and why it was written.",
    ),
    [
      {
        reasoning:
          "Criterion A (Analysing): audience — parents of students; purpose — to inform about the trip and request permission.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion C (Producing text): formal tone, full details and polite request suit parents.",
        marks: 1,
        markCode: "C",
      },
    ],
    "Audience: parents. Purpose: inform + request permission. Tone: formal and courteous.",
    {
      title: "The Letter",
      author: "Written for Akademik Space",
      text: "Dear Parents, our class will visit the science museum on Friday 14 May. Please return the permission slip by Wednesday. We would be grateful for your support.",
    },
  ),
  mcq(
    "mll2-u3-audience-purpose-q9",
    "challenge",
    "Why is 'wanna hang out?' inappropriate for a formal email?",
    [
      "It is too long",
      "It is too casual for the audience and purpose",
      "It uses correct grammar",
      "It is too polite",
    ],
    1,
    principle(
      "technique",
      "Register and audience",
      "Language must match the audience and purpose.",
    ),
    "Criterion A (Analysing): 'wanna' is casual slang — wrong for a formal email — (b).",
    "**(b)** It is too casual for the audience and purpose",
  ),
  open(
    "mll2-u3-audience-purpose-q10",
    "challenge",
    3,
    "Rewrite this message for two different audiences: a close friend and the school principal.",
    principle(
      "technique",
      "Audience adaptation",
      "Same content, different register.",
    ),
    [
      {
        reasoning:
          "Criterion C (Producing text): friend version — 'Hey! Library's closed Friday, so bring your books back Thursday!'",
        marks: 1,
        markCode: "C",
      },
      {
        reasoning:
          "Criterion C (Producing text): principal version — 'Dear Principal, the library will be closed this Friday for stocktaking...'",
        marks: 1,
        markCode: "C",
      },
      {
        reasoning:
          "Criterion D (Using language): differences in vocabulary, tone and politeness show audience awareness.",
        marks: 1,
        markCode: "D",
      },
    ],
    "Friend: casual and brief. Principal: formal, polite and detailed.",
    {
      title: "The Message",
      author: "Written for Akademik Space",
      text: "Hey! Library's closed Friday, so bring your books back Thursday!",
    },
  ),
  mcq(
    "mll2-u3-audience-purpose-q11",
    "foundation",
    "Who is the likely audience of a toy advertisement?",
    [
      "Retired teachers",
      "Children and their parents",
      "Bank managers",
      "Poets",
    ],
    1,
    principle("definition", "Audience", "Audience is the intended reader(s)."),
    "Criterion A (Analysing): toy ads target children and parents — (b).",
    "**(b)** Children and their parents",
  ),
  numeric(
    "mll2-u3-audience-purpose-q12",
    "core",
    "How many formal language features appear in this notice?",
    3,
    principle(
      "technique",
      "Formal register",
      "Formal texts use polite phrasing, full sentences and impersonal tone.",
    ),
    "Criterion A (Analysing): 'TO ALL STUDENTS', 'will be closed', 'We apologize' = 3 formal features.",
    "3",
    {
      title: "The Notice",
      author: "Written for Akademik Space",
      text: "TO ALL STUDENTS: The library will be closed this Friday for stocktaking. We apologize for any inconvenience.",
    },
  ),
  open(
    "mll2-u3-audience-purpose-q13",
    "challenge",
    3,
    "Analyse the audience, purpose and tone of this text.",
    principle(
      "technique",
      "Context and register",
      "Formal texts use clear, polite, structured language.",
    ),
    [
      {
        reasoning:
          "Criterion A (Analysing): audience — all students; purpose — to inform about closure and request action.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion D (Using language): tone is formal and polite — 'We apologize for any inconvenience'.",
        evidence: "We apologize for any inconvenience",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion B (Organizing): clear structure — heading, instruction, deadline, apology — suits busy readers.",
        marks: 1,
        markCode: "B",
      },
    ],
    "Audience: students. Purpose: inform + request. Tone: formal/polite. Language is clear, structured and courteous.",
    {
      title: "The Notice",
      author: "Written for Akademik Space",
      text: "TO ALL STUDENTS: The library will be closed this Friday for stocktaking. Please return all borrowed books by Thursday. We apologize for any inconvenience.",
    },
  ),
  mcq(
    "mll2-u3-audience-purpose-q14",
    "foundation",
    "What is the main purpose of a poem?",
    [
      "To inform with facts",
      "To entertain and express feelings",
      "To give instructions",
      "To persuade voters",
    ],
    1,
    principle(
      "definition",
      "Expressive purpose",
      "Poems often entertain and express.",
    ),
    "Criterion A (Analysing): poems mainly entertain and express — (b).",
    "**(b)** To entertain and express feelings",
  ),
  open(
    "mll2-u3-audience-purpose-q15",
    "core",
    2,
    "Rewrite this casual message in formal English.",
    principle(
      "technique",
      "Register adaptation",
      "Formal English uses complete sentences, polite phrasing and standard vocabulary.",
    ),
    [
      {
        reasoning:
          "Criterion D (Using language): 'Hey, can't make it Friday — something came up. Sorry!' → 'Dear Sam, I am afraid I will be unable to attend on Friday...'",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion C (Producing text): formal version is polite, complete and appropriate for a teacher.",
        marks: 1,
        markCode: "C",
      },
    ],
    "Dear Sam, I am afraid I will be unable to attend on Friday as something has come up. I apologise for any inconvenience.",
    {
      title: "The Message",
      author: "Written for Akademik Space",
      text: "Hey, can't make it Friday — something came up. Sorry!",
    },
  ),
  open(
    "mll2-u3-audience-purpose-q16",
    "challenge",
    5,
    "Answer all parts.",
    principle(
      "technique",
      "Audience adaptation",
      "Same content, different register and structure.",
    ),
    [
      {
        part: "a",
        reasoning:
          "Criterion C (Producing text): friend version — 'Hey! School trip next week — sign the form tonight!'",
        marks: 2,
        markCode: "C",
      },
      {
        part: "a",
        reasoning:
          "Criterion C (Producing text): parent version — 'Dear Parents, your child will attend...'",
        marks: 1,
        markCode: "C",
      },
      {
        part: "b",
        reasoning:
          "Criterion A (Analysing): vocabulary differs — slang/abbreviations vs formal words.",
        marks: 1,
        markCode: "A",
      },
      {
        part: "b",
        reasoning:
          "Criterion A (Analysing): tone differs — casual/direct vs polite/detailed.",
        marks: 1,
        markCode: "A",
      },
    ],
    "(a) Casual note vs formal letter. (b) Slang vs formal vocabulary; casual vs polite tone.",
    undefined,
    [
      {
        label: "a",
        prompt:
          "Write the same message ('trip next week') for a friend and a parent.",
        marks: 3,
      },
      { label: "b", prompt: "Explain two language differences.", marks: 2 },
    ],
  ),
];

export const purposeTypesQuestions: Question[] = [
  mcq(
    "mll2-u3-purpose-types-q5",
    "foundation",
    "What is the main purpose of a news report?",
    [
      "To entertain with fiction",
      "To inform with facts",
      "To persuade you to buy",
      "To express personal feelings",
    ],
    1,
    principle(
      "definition",
      "Informative purpose",
      "News reports inform with facts.",
    ),
    "Criterion A (Analysing): news reports inform — (b).",
    "**(b)** To inform with facts",
  ),
  numeric(
    "mll2-u3-purpose-types-q6",
    "foundation",
    "How many distinct purposes does this film review serve?",
    3,
    principle(
      "technique",
      "Multiple purposes",
      "Reviews can inform, express and persuade.",
    ),
    "Criterion A (Analysing): it informs (describes film), expresses (personal reaction) and persuades (recommends) — 3.",
    "3",
    {
      title: "The Review",
      author: "Written for Akademik Space",
      text: "I loved this film. The animation was breathtaking and the story made me cry. Overall, a beautiful film with a few rough edges.",
    },
  ),
  mcq(
    "mll2-u3-purpose-types-q7",
    "core",
    "Which phrase is typical of persuasive writing?",
    [
      "According to the report",
      "Don't miss out — buy now!",
      "The meeting is at 3pm",
      "She felt happy",
    ],
    1,
    principle(
      "technique",
      "Persuasive features",
      "Persuasive texts use commands, urgency and emotional language.",
    ),
    "Criterion A (Analysing): 'Don't miss out — buy now!' is persuasive — (b).",
    "**(b)** Don't miss out — buy now!",
    undefined,
    "D",
  ),
  open(
    "mll2-u3-purpose-types-q8",
    "core",
    2,
    "Identify the purpose of each text and one feature that shows it.",
    principle(
      "technique",
      "Purpose and features",
      "Language features reveal purpose.",
    ),
    [
      {
        reasoning:
          "Criterion A (Analysing): Text A informs — facts and times; Text B persuades — 'Imagine', 'Don't miss'.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): features match — factual/neutral vs emotional/commanding.",
        marks: 1,
        markCode: "A",
      },
    ],
    "Text A informs (facts/times); Text B persuades ('Imagine', 'Don't miss').",
    {
      title: "Two Texts",
      author: "Written for Akademik Space",
      text: "Text A: 'The museum is open Tuesday to Sunday, 10am to 6pm.'\n\nText B: 'Imagine standing before a million-year-old dinosaur! Don't miss this once-in-a-lifetime exhibition!'",
    },
  ),
  mcq(
    "mll2-u3-purpose-types-q9",
    "challenge",
    "Which text both entertains and informs?",
    [
      "A recipe",
      "A story that teaches a lesson",
      "A bank statement",
      "A traffic sign",
    ],
    1,
    principle(
      "technique",
      "Multiple purposes",
      "Stories can entertain while expressing themes.",
    ),
    "Criterion A (Analysing): a story entertains and can express/inform through its theme — (b).",
    "**(b)** A story that teaches a lesson",
  ),
  open(
    "mll2-u3-purpose-types-q10",
    "challenge",
    3,
    "Explain how this text combines informing and persuading.",
    principle(
      "technique",
      "Combined purposes",
      "Texts often mix purposes in one piece.",
    ),
    [
      {
        reasoning:
          "Criterion A (Analysing): it informs — gives facts about the event (time, place, cost).",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): it persuades — 'Don't miss', 'best show of the year' urges attendance.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): the combination is typical of an announcement or poster.",
        marks: 1,
        markCode: "A",
      },
    ],
    "It informs (time/place/cost) and persuades ('Don't miss', 'best show') — a typical announcement.",
    {
      title: "The Poster",
      author: "Written for Akademik Space",
      text: "School Concert — Friday 7pm, Main Hall. Entry free. Don't miss the best show of the year! Bring your friends.",
    },
  ),
  mcq(
    "mll2-u3-purpose-types-q11",
    "foundation",
    "What is the main purpose of a diary entry?",
    [
      "To inform the public",
      "To express personal feelings",
      "To persuade people",
      "To give instructions",
    ],
    1,
    principle(
      "definition",
      "Expressive purpose",
      "Diaries express personal feelings.",
    ),
    "Criterion A (Analysing): diaries express — (b).",
    "**(b)** To express personal feelings",
  ),
  numeric(
    "mll2-u3-purpose-types-q12",
    "core",
    "How many persuasive techniques appear in this advertisement?",
    3,
    principle(
      "technique",
      "Persuasive techniques",
      "Commands, urgency and emotional language persuade.",
    ),
    "Criterion A (Analysing): 'Imagine', 'Don't miss', 'once-in-a-lifetime' = 3 persuasive techniques.",
    "3",
    {
      title: "The Ad",
      author: "Written for Akademik Space",
      text: "Imagine a holiday where every detail is perfect. Don't miss our summer sale — once-in-a-lifetime prices!",
    },
  ),
  open(
    "mll2-u3-purpose-types-q13",
    "challenge",
    3,
    "Explain why this text is mainly expressive rather than informative.",
    principle(
      "technique",
      "Purpose analysis",
      "Expressive texts share feelings; informative texts give facts.",
    ),
    [
      {
        reasoning:
          "Criterion A (Analysing): it focuses on feelings — 'I felt', 'my heart ached' — not facts.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): there are no statistics, dates or instructions — just personal experience.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): the purpose is to share emotion, not to inform or persuade.",
        marks: 1,
        markCode: "A",
      },
    ],
    "It is expressive — it shares personal feelings ('I felt', 'my heart ached') rather than giving facts or instructions.",
    {
      title: "The Diary",
      author: "Written for Akademik Space",
      text: "Today I felt so happy. My heart ached with joy when I saw the sunrise. I wanted to shout it from the rooftops.",
    },
  ),
  mcq(
    "mll2-u3-purpose-types-q14",
    "foundation",
    "What is the main purpose of an instruction manual?",
    [
      "To entertain",
      "To inform with steps",
      "To persuade",
      "To express feelings",
    ],
    1,
    principle(
      "definition",
      "Informative purpose",
      "Manuals inform with instructions.",
    ),
    "Criterion A (Analysing): manuals inform — (b).",
    "**(b)** To inform with steps",
  ),
  mcq(
    "mll2-u3-purpose-types-q15",
    "core",
    "Which sentence is persuasive?",
    [
      "The library opens at 9am.",
      "You won't want to miss the best show of the year!",
      "I felt happy today.",
      "The concert is on Friday.",
    ],
    1,
    principle(
      "technique",
      "Purpose in writing",
      "Persuasive sentences urge action with commands and enthusiasm.",
    ),
    "Criterion A (Analysing): 'You won't want to miss' urges attendance — persuasive — (b).",
    "**(b)** You won't want to miss the best show of the year!",
  ),
  open(
    "mll2-u3-purpose-types-q16",
    "challenge",
    5,
    "Answer all parts.",
    principle(
      "technique",
      "Combined purposes",
      "Texts often mix informing, persuading and expressing.",
    ),
    [
      {
        part: "a",
        reasoning:
          "Criterion C (Producing text): informative sentence — 'The concert is on Friday at 7pm.'",
        marks: 1,
        markCode: "C",
      },
      {
        part: "b",
        reasoning:
          "Criterion C (Producing text): persuasive sentence — 'You won't want to miss the best show of the year!'",
        marks: 1,
        markCode: "C",
      },
      {
        part: "c",
        reasoning:
          "Criterion C (Producing text): expressive sentence — 'I can't wait — I've been looking forward to this all term!'",
        marks: 1,
        markCode: "C",
      },
      {
        part: "d",
        reasoning:
          "Criterion B (Organizing): they could form one announcement combining purposes.",
        marks: 1,
        markCode: "B",
      },
      {
        part: "d",
        reasoning:
          "Criterion A (Analysing): most real texts serve multiple purposes at once.",
        marks: 1,
        markCode: "A",
      },
    ],
    "(a) 'The concert is on Friday at 7pm.' (b) 'You won't want to miss it!' (c) 'I can't wait!' (d) They form one announcement.",
    undefined,
    [
      { label: "a", prompt: "Write one sentence that informs.", marks: 1 },
      { label: "b", prompt: "Write one sentence that persuades.", marks: 1 },
      {
        label: "c",
        prompt: "Write one sentence that expresses a feeling.",
        marks: 1,
      },
      {
        label: "d",
        prompt: "Explain how these could appear in one text.",
        marks: 2,
      },
    ],
  ),
];

export const sensoryDetailQuestions: Question[] = [
  mcq(
    "mll2-u3-sensory-detail-q5",
    "foundation",
    "Which detail uses the sense of touch?",
    [
      "The bell rang loudly",
      "The ice was cold",
      "The roses smelled sweet",
      "The sky was grey",
    ],
    1,
    principle(
      "technique",
      "Sensory imagery",
      "Touch imagery describes texture or temperature.",
    ),
    "Criterion A (Analysing): 'cold' is touch — (b).",
    "**(b)** The ice was cold",
  ),
  numeric(
    "mll2-u3-sensory-detail-q6",
    "foundation",
    "How many different senses are used in this description?",
    4,
    principle(
      "technique",
      "Sensory checklist",
      "Good description uses multiple senses.",
    ),
    "Criterion A (Analysing): sight (golden), sound (crashed), smell (salt), touch (burned) = 4 senses.",
    "4",
    {
      title: "The Beach",
      author: "Written for Akademik Space",
      text: "The beach stretched golden under the sun. Waves crashed and hissed over my feet, salt spray stung my lips, and the warm sand burned between my toes.",
    },
  ),
  mcq(
    "mll2-u3-sensory-detail-q7",
    "core",
    "Which is the most specific sensory detail?",
    [
      "The food was nice",
      "The soup was hot and salty, with herbs floating on top",
      "It was a good meal",
      "The restaurant was nice",
    ],
    1,
    principle(
      "technique",
      "Specificity",
      "Specific sensory details create vivid pictures.",
    ),
    "Criterion A (Analysing): 'hot and salty, with herbs' is specific — (b).",
    "**(b)** The soup was hot and salty, with herbs floating on top",
  ),
  open(
    "mll2-u3-sensory-detail-q8",
    "core",
    2,
    "Write two sentences describing a snowy day using two different senses.",
    principle("technique", "Sensory writing", "Use specific sensory details."),
    [
      {
        reasoning:
          "Criterion C (Producing text): sound — 'Snow whispered against the windows all night.'",
        marks: 1,
        markCode: "C",
      },
      {
        reasoning:
          "Criterion C (Producing text): touch/sight — 'The air smelled clean and the snow crunched under my boots.'",
        marks: 1,
        markCode: "C",
      },
    ],
    "Snow whispered against the windows. The air smelled clean; snow crunched under my boots.",
  ),
  mcq(
    "mll2-u3-sensory-detail-q9",
    "challenge",
    "Which sentence best 'shows' rather than 'tells'?",
    [
      "She was very scared.",
      "Her hands trembled and she pressed herself against the wall.",
      "She felt frightened.",
      "It was a scary moment.",
    ],
    1,
    principle(
      "technique",
      "Show don't tell",
      "Show emotions through actions and senses.",
    ),
    "Criterion A (Analysing): trembling hands and pressing against wall show fear — (b).",
    "**(b)** Her hands trembled and she pressed herself against the wall.",
  ),
  open(
    "mll2-u3-sensory-detail-q10",
    "challenge",
    3,
    "Compare these two descriptions and explain why one is more effective.",
    principle(
      "technique",
      "Specificity",
      "Specific sensory details create vivid pictures.",
    ),
    [
      {
        reasoning:
          "Criterion A (Analysing): Version A only says 'nice' — no sensory detail.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): Version B names specific smells, sounds and sights — 'saffron', 'hummed', 'sizzle'.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): B shows the market's busyness; A only tells us it was busy.",
        marks: 1,
        markCode: "A",
      },
    ],
    "Version B is more effective — specific sensory details create a vivid picture instead of just stating 'nice'.",
    {
      title: "Two Descriptions",
      author: "Written for Akademik Space",
      text: "Version A: 'The market was nice.'\n\nVersion B: 'Stalls overflowed with spices — saffron, cumin, dried chillies — and the air hummed with voices.'",
    },
  ),
  mcq(
    "mll2-u3-sensory-detail-q11",
    "foundation",
    "Which detail uses the sense of taste?",
    [
      "The music was loud",
      "The soup tasted salty",
      "The room was dark",
      "The cat was soft",
    ],
    1,
    principle(
      "technique",
      "Sensory imagery",
      "Taste imagery describes flavours.",
    ),
    "Criterion A (Analysing): 'salty' is taste — (b).",
    "**(b)** The soup tasted salty",
  ),
  numeric(
    "mll2-u3-sensory-detail-q12",
    "core",
    "How many sensory details appear in this sentence?",
    3,
    principle(
      "technique",
      "Sensory checklist",
      "Each sensory detail appeals to a sense.",
    ),
    "Criterion A (Analysing): 'smelled' (smell), 'hummed' (sound), 'warm' (touch) = 3.",
    "3",
    {
      title: "The Kitchen",
      author: "Written for Akademik Space",
      text: "The kitchen smelled of coffee, the fridge hummed, and the soup felt warm in my hands.",
    },
  ),
  open(
    "mll2-u3-sensory-detail-q13",
    "challenge",
    3,
    "Improve this flat description with sensory details.",
    principle(
      "technique",
      "Sensory writing",
      "Add specific sensory details to create presence.",
    ),
    [
      {
        reasoning:
          "Criterion C (Producing text): add sight — 'golden light through the trees'.",
        marks: 1,
        markCode: "C",
      },
      {
        reasoning:
          "Criterion C (Producing text): add sound/smell — 'birds sang' / 'smelled of pine'.",
        marks: 1,
        markCode: "C",
      },
      {
        reasoning:
          "Criterion D (Using language): e.g. 'Golden light filtered through the pines; birds sang and the air smelled of resin.'",
        marks: 1,
        markCode: "D",
      },
    ],
    "e.g. 'Golden light filtered through the pines; birds sang and the air smelled of resin.'",
    {
      title: "The Forest",
      author: "Written for Akademik Space",
      text: "The forest was nice.",
    },
  ),
  mcq(
    "mll2-u3-sensory-detail-q14",
    "foundation",
    "What is a simile?",
    [
      "A comparison using 'like' or 'as'",
      "A type of punctuation",
      "A long sentence",
      "A character's name",
    ],
    0,
    principle(
      "convention",
      "Simile",
      "A simile compares using 'like' or 'as'.",
    ),
    "Criterion A (Analysing): simile = 'like'/'as' comparison — (a).",
    "**(a)** A comparison using 'like' or 'as'",
  ),
  numeric(
    "mll2-u3-sensory-detail-q15",
    "core",
    "How many different senses are used in this description?",
    3,
    principle(
      "technique",
      "Sensory checklist",
      "Each sensory detail appeals to a sense.",
    ),
    "Criterion A (Analysing): sight (city/lights/window), sound (siren wailed) and smell (smelled of rain) = 3 senses.",
    "3",
    {
      title: "The View",
      author: "Written for Akademik Space",
      text: "The city stretched below us, lights twinkling like stars. A siren wailed somewhere, and the air smelled of rain. Then I noticed one lit window on the top floor — hers.",
    },
  ),
  open(
    "mll2-u3-sensory-detail-q16",
    "challenge",
    5,
    "Answer all parts.",
    principle(
      "technique",
      "Immersive description",
      "Multiple senses create presence.",
    ),
    [
      {
        part: "a",
        reasoning:
          "Criterion C (Producing text): three sensory sentences — e.g. smell ('fresh bread'), sound ('kettle whistled'), sight ('sunlight').",
        marks: 2,
        markCode: "C",
      },
      {
        part: "a",
        reasoning:
          "Criterion D (Using language): correct grammar and punctuation.",
        marks: 1,
        markCode: "D",
      },
      {
        part: "b",
        reasoning:
          "Criterion A (Analysing): multiple senses let the reader imagine being in the kitchen.",
        marks: 1,
        markCode: "A",
      },
      {
        part: "b",
        reasoning:
          "Criterion A (Analysing): specific details ('fresh bread') are more immersive than general ones.",
        marks: 1,
        markCode: "A",
      },
    ],
    "(a) Three sensory sentences. (b) Multiple senses create presence and specificity immerses the reader.",
    undefined,
    [
      {
        label: "a",
        prompt:
          "Write three sentences describing a kitchen using three different senses.",
        marks: 3,
      },
      {
        label: "b",
        prompt: "Explain how your description helps the reader 'be there'.",
        marks: 2,
      },
    ],
  ),
];

export const strongWordsQuestions: Question[] = [
  mcq(
    "mll2-u3-strong-words-q5",
    "foundation",
    "Which is a stronger verb than 'said'?",
    ["Spoke", "Talked", "Whispered", "Communicated"],
    2,
    principle(
      "technique",
      "Strong verbs",
      "Precise verbs show tone and manner.",
    ),
    "Criterion D (Using language): 'whispered' is precise — shows quiet speech — (c).",
    "**(c)** Whispered",
    undefined,
    "D",
  ),
  numeric(
    "mll2-u3-strong-words-q6",
    "foundation",
    "How many weak verbs appear in this sentence?",
    2,
    principle(
      "technique",
      "Weak vs strong verbs",
      "Weak verbs are general: went, got, made, said.",
    ),
    "Criterion D (Using language): 'went' and 'said' are weak — 2.",
    "2",
    {
      title: "The Sentence",
      author: "Written for Akademik Space",
      text: "He went to the door and said hello.",
    },
  ),
  mcq(
    "mll2-u3-strong-words-q7",
    "core",
    "Which adjective is most precise for 'big'?",
    ["Large", "Huge", "Enormous", "Biggish"],
    2,
    principle(
      "technique",
      "Precise adjectives",
      "Choose adjectives that carry exact meaning.",
    ),
    "Criterion D (Using language): 'enormous' is stronger and more precise — (c).",
    "**(c)** Enormous",
    undefined,
    "D",
  ),
  open(
    "mll2-u3-strong-words-q8",
    "core",
    2,
    "Replace the weak verbs with stronger ones.",
    principle("technique", "Strong verbs", "Choose verbs that match the tone."),
    [
      {
        reasoning:
          "Criterion D (Using language): 'Stop!' → 'shouted'/'cried'/'barked' (command tone).",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion D (Using language): 'I'm sorry' quietly → 'whispered'/'murmured'/'admitted'.",
        marks: 1,
        markCode: "D",
      },
    ],
    "e.g. 'shouted' for the command; 'whispered'/'murmured' for the quiet apology.",
    {
      title: "The Dialogue",
      author: "Written for Akademik Space",
      text: "'Stop!' ___ she. 'I'm sorry,' ___ he quietly.",
    },
  ),
  mcq(
    "mll2-u3-strong-words-q9",
    "challenge",
    "Why is 'ran quickly' weaker than 'sprinted'?",
    [
      "It is longer",
      "One precise verb is more vivid and economical",
      "It uses too many adjectives",
      "It is in the wrong tense",
    ],
    1,
    principle(
      "technique",
      "Word economy",
      "One strong verb beats a weak verb plus adverb.",
    ),
    "Criterion A (Analysing): 'sprinted' is one precise word — more vivid and economical — (b).",
    "**(b)** One precise verb is more vivid and economical",
  ),
  open(
    "mll2-u3-strong-words-q10",
    "challenge",
    3,
    "Improve this sentence with strong words.",
    principle(
      "technique",
      "Word precision",
      "Replace general verbs and adjectives with specific alternatives.",
    ),
    [
      {
        reasoning:
          "Criterion D (Using language): 'went' → 'slipped', 'strode' or 'crept'.",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion D (Using language): 'big old' → 'sprawling', 'crumbling' or 'ancient'.",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion C (Producing text): 'looked around' → 'scanned', 'surveyed' or 'peeked'.",
        marks: 1,
        markCode: "C",
      },
    ],
    "e.g. 'The man strode into the sprawling old mansion and surveyed the room.'",
    {
      title: "The Building",
      author: "Written for Akademik Space",
      text: "The man went into the big old building and looked around.",
    },
  ),
  mcq(
    "mll2-u3-strong-words-q11",
    "foundation",
    "Which noun is most precise?",
    ["Building", "House", "Mansion", "Place"],
    2,
    principle(
      "technique",
      "Precise nouns",
      "Specific nouns create clearer pictures.",
    ),
    "Criterion D (Using language): 'mansion' is more precise than 'building' or 'house' — (c).",
    "**(c)** Mansion",
    undefined,
    "D",
  ),
  numeric(
    "mll2-u3-strong-words-q12",
    "core",
    "How many adjectives need replacing in this sentence?",
    2,
    principle(
      "technique",
      "Adjective precision",
      "Choose one precise adjective or a stronger noun.",
    ),
    "Criterion D (Using language): 'big' and 'old' are both weak — 2.",
    "2",
    {
      title: "The House",
      author: "Written for Akademik Space",
      text: "The big old house stood alone.",
    },
  ),
  open(
    "mll2-u3-strong-words-q13",
    "challenge",
    3,
    "Choose the best verb for each context and explain why.",
    principle(
      "technique",
      "Verb precision",
      "Verb choice depends on tone and context.",
    ),
    [
      {
        reasoning:
          "Criterion D (Using language): 'Stop!' → 'shouted' — forceful command.",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion D (Using language): 'I'm sorry' quietly → 'whispered' — soft, hesitant.",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion A (Analysing): verb choice must match the emotion and volume of the moment.",
        marks: 1,
        markCode: "A",
      },
    ],
    "'Shouted' for the command; 'whispered' for the quiet apology — verbs match tone.",
    {
      title: "The Dialogue",
      author: "Written for Akademik Space",
      text: "'Stop!' ___ she. 'I'm sorry,' ___ he quietly.",
    },
  ),
  mcq(
    "mll2-u3-strong-words-q14",
    "foundation",
    "Which verb best describes speaking very quietly?",
    ["Shouted", "Whispered", "Screamed", "Announced"],
    1,
    principle(
      "technique",
      "Strong verbs",
      "Precise verbs match the manner of action.",
    ),
    "Criterion D (Using language): 'whispered' = very quiet speech — (b).",
    "**(b)** Whispered",
    undefined,
    "D",
  ),
  mcq(
    "mll2-u3-strong-words-q15",
    "core",
    "Which rewrite uses the strongest words?",
    [
      "He went to the old house.",
      "He walked slowly to the old house.",
      "He shuffled towards the crumbling house.",
      "He moved to the house.",
    ],
    2,
    principle(
      "technique",
      "Word precision",
      "Replace weak verbs and adjectives with precise alternatives.",
    ),
    "Criterion D (Using language): 'shuffled' and 'crumbling' are precise — (c).",
    "**(c)** He shuffled towards the crumbling house.",
    {
      title: "The House",
      author: "Written for Akademik Space",
      text: "He walked slowly to the old house.",
    },
    "D",
  ),
  open(
    "mll2-u3-strong-words-q16",
    "challenge",
    5,
    "Answer all parts.",
    principle(
      "technique",
      "Precision",
      "One strong word beats several weak ones.",
    ),
    [
      {
        part: "a",
        reasoning:
          "Criterion C (Producing text): a strong verb — sprinted, dashed, stumbled, crept.",
        marks: 1,
        markCode: "C",
      },
      {
        part: "b",
        reasoning:
          "Criterion C (Producing text): a precise adjective — 'desolate alley', 'eerie cellar'.",
        marks: 1,
        markCode: "C",
      },
      {
        part: "c",
        reasoning:
          "Criterion D (Using language): e.g. 'She shuffled to the door and pushed it open.' — stronger verbs.",
        marks: 2,
        markCode: "D",
      },
      {
        part: "d",
        reasoning:
          "Criterion A (Analysing): 'shouted' is one precise word; 'said loudly' uses two — strong verbs are more economical.",
        marks: 1,
        markCode: "A",
      },
    ],
    "(a) e.g. 'She sprinted.' (b) 'the desolate alley'. (c) 'She shuffled to the door and pushed it open.' (d) One precise verb beats verb+adverb.",
    undefined,
    [
      {
        label: "a",
        prompt:
          "Write a sentence describing someone running using a strong verb.",
        marks: 1,
      },
      {
        label: "b",
        prompt:
          "Write a sentence describing a scary place using one precise adjective.",
        marks: 1,
      },
      {
        label: "c",
        prompt: "Rewrite: 'She walked slowly to the door and opened it.'",
        marks: 2,
      },
      {
        label: "d",
        prompt: "Explain why 'said loudly' is weaker than 'shouted'.",
        marks: 1,
      },
    ],
  ),
];

export const editingQuestions: Question[] = [
  mcq(
    "mll2-u3-editing-q5",
    "foundation",
    "What is the difference between editing and proofreading?",
    [
      "They are the same",
      "Editing improves content/style; proofreading checks final errors",
      "Proofreading comes first",
      "Editing is only for spelling",
    ],
    1,
    principle(
      "convention",
      "Editing stages",
      "Edit for content/style first, then proofread for errors.",
    ),
    "Criterion B (Organizing): editing improves ideas/style; proofreading catches errors — (b).",
    "**(b)** Editing improves content and style; proofreading checks final spelling/punctuation",
    undefined,
    "B",
  ),
  numeric(
    "mll2-u3-editing-q6",
    "foundation",
    "How many errors appear in this sentence?",
    2,
    principle(
      "technique",
      "Common errors",
      "Pronoun case and verb forms are common targets.",
    ),
    "Criterion D (Using language): 'Me' should be 'I' and 'buyed' should be 'bought' — 2 errors.",
    "2",
    {
      title: "The Sentence",
      author: "Written for Akademik Space",
      text: "Me and Sam buyed sweets.",
    },
  ),
  mcq(
    "mll2-u3-editing-q7",
    "core",
    "Which is a clarity problem?",
    [
      "A missing comma",
      "An ambiguous pronoun reference",
      "A spelling mistake",
      "A capital letter",
    ],
    1,
    principle(
      "technique",
      "Clarity",
      "Clarity means the reader can understand exactly who/what.",
    ),
    "Criterion A (Analysing): ambiguous pronoun = unclear meaning — (b).",
    "**(b)** An ambiguous pronoun reference",
    undefined,
    "A",
  ),
  open(
    "mll2-u3-editing-q8",
    "core",
    2,
    "Identify and fix the error in this sentence.",
    principle(
      "technique",
      "Common errors",
      "Check pronoun case and verb forms.",
    ),
    [
      {
        reasoning:
          "Criterion D (Using language): 'Me and Sam' → 'Sam and I' or 'We'.",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion D (Using language): 'buyed' → 'bought' (irregular past tense).",
        marks: 1,
        markCode: "D",
      },
    ],
    "Sam and I went to the shops and we bought some sweets.",
    {
      title: "The Sentence",
      author: "Written for Akademik Space",
      text: "Me and Sam went to the shops and we buyed some sweets.",
    },
  ),
  mcq(
    "mll2-u3-editing-q9",
    "challenge",
    "Which sentence has the best variety?",
    [
      "She ran. She was late. She was tired.",
      "Running late and exhausted, she sprinted to the gate.",
      "The end. The middle. The start.",
      "It was nice. It was good. It was fine.",
    ],
    1,
    principle(
      "technique",
      "Sentence variety",
      "Mixing sentence lengths creates flow.",
    ),
    "Criterion B (Organizing): the second combines ideas smoothly — (b).",
    "**(b)** Running late and exhausted, she sprinted to the gate.",
    undefined,
    "B",
  ),
  open(
    "mll2-u3-editing-q10",
    "challenge",
    3,
    "Edit this paragraph for clarity and variety.",
    principle(
      "technique",
      "Editing for clarity and variety",
      "Fix repetition and vague words.",
    ),
    [
      {
        reasoning:
          "Criterion B (Organizing): every sentence starts 'It had' or 'We' — repetitive structure.",
        marks: 1,
        markCode: "B",
      },
      {
        reasoning:
          "Criterion C (Producing text): 'nice', 'games', 'fun' are vague — add specifics.",
        marks: 1,
        markCode: "C",
      },
      {
        reasoning:
          "Criterion D (Using language): e.g. 'The park was shaded by old trees and a still lake. We raced across the playground, shrieking with laughter.'",
        marks: 1,
        markCode: "D",
      },
    ],
    "Problems: repetitive 'It had' and vague words. Fix: vary sentences and add specifics.",
    {
      title: "The Park",
      author: "Written for Akademik Space",
      text: "The park was nice. It had trees. It had a lake. It had a playground. We played games. We had fun.",
    },
  ),
  mcq(
    "mll2-u3-editing-q11",
    "foundation",
    "What should you check first when editing?",
    ["Spelling", "Clarity and meaning", "Font size", "Page numbers"],
    1,
    principle(
      "technique",
      "Editing order",
      "Check clarity first, then structure, words, variety, correctness.",
    ),
    "Criterion B (Organizing): clarity comes first — (b).",
    "**(b)** Clarity and meaning",
    undefined,
    "B",
  ),
  numeric(
    "mll2-u3-editing-q12",
    "core",
    "How many errors need fixing in this sentence?",
    2,
    principle(
      "technique",
      "Common errors",
      "Run-ons and subject-verb agreement are common editing targets.",
    ),
    "Criterion D (Using language): the run-on needs punctuation and 'they was' should be 'they were' — 2 errors.",
    "2",
    {
      title: "The Sentence",
      author: "Written for Akademik Space",
      text: "When the bell rang the students ran to class they was late.",
    },
  ),
  numeric(
    "mll2-u3-editing-q13",
    "challenge",
    "How many sentences in this draft begin with 'It had'?",
    3,
    principle(
      "technique",
      "Sentence variety",
      "Repeated sentence beginnings weaken writing.",
    ),
    "Criterion B (Organizing): 'It had trees', 'It had a lake' and 'It had a playground' = 3 repetitions.",
    "3",
    {
      title: "The Park",
      author: "Written for Akademik Space",
      text: "The park was nice. It had trees. It had a lake. It had a playground. We played games. We had fun.",
    },
  ),
  mcq(
    "mll2-u3-editing-q14",
    "foundation",
    "Which is the correct punctuation?",
    [
      "When the bell rang the students ran.",
      "When the bell rang, the students ran.",
      "When the bell rang; the students ran.",
      "When the bell rang: the students ran.",
    ],
    1,
    principle(
      "convention",
      "Punctuation",
      "A comma separates the dependent clause from the main clause.",
    ),
    "Criterion D (Using language): comma after 'rang' — (b).",
    "**(b)** When the bell rang, the students ran.",
    undefined,
    "D",
  ),
  open(
    "mll2-u3-editing-q15",
    "core",
    2,
    "Edit this sentence for sentence variety.",
    principle(
      "technique",
      "Sentence variety",
      "Vary sentence beginnings and lengths.",
    ),
    [
      {
        reasoning:
          "Criterion B (Organizing): 'She' starts every sentence — vary beginnings.",
        marks: 1,
        markCode: "B",
      },
      {
        reasoning:
          "Criterion D (Using language): e.g. 'Running late, she grabbed her bag. The door slammed behind her. She was gone.'",
        marks: 1,
        markCode: "D",
      },
    ],
    "Vary sentence beginnings — e.g. 'Running late, she grabbed her bag. The door slammed. She was gone.'",
    {
      title: "The Morning",
      author: "Written for Akademik Space",
      text: "She woke up. She got dressed. She went to school. She was late.",
    },
  ),
  open(
    "mll2-u3-editing-q16",
    "challenge",
    5,
    "Answer all parts.",
    principle(
      "technique",
      "Editing for clarity and correctness",
      "Fix run-ons, agreement and unclear references.",
    ),
    [
      {
        part: "a",
        reasoning:
          "Criterion D (Using language): clarity — 'the bell rang the students ran' is a run-on; 'they was' should be 'they were'.",
        marks: 2,
        markCode: "D",
      },
      {
        part: "b",
        reasoning:
          "Criterion D (Using language): 'When the bell rang, the students ran to class. They were late.'",
        marks: 1,
        markCode: "D",
      },
      {
        part: "c",
        reasoning:
          "Criterion B (Organizing): reading aloud reveals rhythm, awkwardness and missing punctuation.",
        marks: 1,
        markCode: "B",
      },
      {
        part: "c",
        reasoning:
          "Criterion C (Producing text): the ear catches errors like 'they was' that eyes may miss.",
        marks: 1,
        markCode: "C",
      },
    ],
    "(a) Run-on + 'they was'. (b) 'When the bell rang, the students ran to class. They were late.' (c) The ear catches rhythm and errors.",
    {
      title: "The Sentence",
      author: "Written for Akademik Space",
      text: "When the bell rang the students ran to class they was late.",
    },
    [
      {
        label: "a",
        prompt: "Identify one clarity and one punctuation problem.",
        marks: 2,
      },
      { label: "b", prompt: "Rewrite the sentence correctly.", marks: 1 },
      {
        label: "c",
        prompt: "Explain why reading aloud helps editing.",
        marks: 2,
      },
    ],
  ),
];

export const revisingQuestions: Question[] = [
  mcq(
    "mll2-u3-revising-q5",
    "foundation",
    "What does revising focus on?",
    [
      "Spelling only",
      "Content, structure and style",
      "Font choice",
      "Page numbers",
    ],
    1,
    principle(
      "definition",
      "Revision",
      "Revision rethinks content, structure and style.",
    ),
    "Criterion B (Organizing): revision = deep improvement — (b).",
    "**(b)** Content, structure and style",
    undefined,
    "B",
  ),
  numeric(
    "mll2-u3-revising-q6",
    "foundation",
    "How many revision questions should you ask about a draft?",
    4,
    principle(
      "technique",
      "Revision questions",
      "Ask about structure, clarity, detail and purpose.",
    ),
    "Criterion B (Organizing): structure, clarity, detail, purpose = 4 key questions.",
    "4",
  ),
  mcq(
    "mll2-u3-revising-q7",
    "core",
    "Which is a structural problem?",
    [
      "A spelling mistake",
      "Events listed with no connection or emphasis",
      "A missing capital letter",
      "A wrong verb tense",
    ],
    1,
    principle(
      "technique",
      "Structural revision",
      "Structure concerns how ideas are organized and connected.",
    ),
    "Criterion B (Organizing): flat list with no connection = structural problem — (b).",
    "**(b)** Events listed with no connection or emphasis",
    undefined,
    "B",
  ),
  open(
    "mll2-u3-revising-q8",
    "core",
    2,
    "Give two revision questions for a story draft.",
    principle(
      "technique",
      "Revision questions",
      "Ask about hook, detail, structure and ending.",
    ),
    [
      {
        reasoning:
          "Criterion B (Organizing): a good revision question checks engagement, e.g. 'Does the beginning hook the reader?'",
        marks: 1,
        markCode: "B",
      },
      {
        reasoning:
          "Criterion B (Organizing): another checks detail or resolution, e.g. 'Is there enough detail?' or 'Does the ending satisfy?'",
        marks: 1,
        markCode: "B",
      },
    ],
    "e.g. 'Does the beginning hook the reader?' 'Is there enough detail?' 'Does the ending satisfy?'",
  ),
  mcq(
    "mll2-u3-revising-q9",
    "challenge",
    "What is the main difference between editing and revising?",
    [
      "Editing is deeper",
      "Revising changes content/structure; editing fixes surface errors",
      "They are identical",
      "Revising is only for spelling",
    ],
    1,
    principle(
      "convention",
      "Edit vs revise",
      "Revision rethinks content; editing fixes errors.",
    ),
    "Criterion A (Analysing): revision changes content/structure; editing fixes surface errors — (b).",
    "**(b)** Revising changes content/structure; editing fixes surface errors",
  ),
  open(
    "mll2-u3-revising-q10",
    "challenge",
    3,
    "Explain two deep revisions needed for this draft.",
    principle(
      "technique",
      "Deep revision",
      "Correct grammar isn't enough — content needs detail and structure.",
    ),
    [
      {
        reasoning:
          "Criterion C (Producing text): add sensory detail and feelings — what does the treasure look like? How does Sam feel?",
        marks: 1,
        markCode: "C",
      },
      {
        reasoning:
          "Criterion B (Organizing): build the middle — obstacles, problems, setbacks — instead of 'followed it. found treasure'.",
        marks: 1,
        markCode: "B",
      },
      {
        reasoning:
          "Criterion A (Analysing): 'The end.' is lazy — replace with a real resolution.",
        marks: 1,
        markCode: "A",
      },
    ],
    "Add sensory detail and feelings; build obstacles in the middle; replace 'The end.' with real resolution.",
    {
      title: "The Draft",
      author: "Written for Akademik Space",
      text: "Sam found a map. He followed it. He found treasure. He was happy. The end.",
    },
  ),
  mcq(
    "mll2-u3-revising-q11",
    "foundation",
    "What should you do first when revising?",
    [
      "Check spelling",
      "Read the draft as if you're a stranger",
      "Change the font",
      "Add more adjectives",
    ],
    1,
    principle(
      "technique",
      "Revision process",
      "Read as a stranger first, then mark problems.",
    ),
    "Criterion B (Organizing): read as a stranger first — (b).",
    "**(b)** Read the draft as if you're a stranger",
    undefined,
    "B",
  ),
  numeric(
    "mll2-u3-revising-q12",
    "core",
    "How many weaknesses are clearly shown in this draft?",
    3,
    principle(
      "technique",
      "Identifying weaknesses",
      "Flat structure, vague words and lazy ending are weaknesses.",
    ),
    "Criterion B (Organizing): flat list, no detail, 'The end.' = 3 weaknesses.",
    "3",
    {
      title: "The Draft",
      author: "Written for Akademik Space",
      text: "I woke up. I ate breakfast. I went to school. School was boring. I went home. I did homework. I slept. The end.",
    },
  ),
  open(
    "mll2-u3-revising-q13",
    "challenge",
    3,
    "How would you revise this ending to make it satisfying?",
    principle(
      "technique",
      "Ending revision",
      "A satisfying ending needs resolution and emotional closure.",
    ),
    [
      {
        reasoning:
          "Criterion B (Organizing): the ending is abrupt — 'The end.' gives no closure.",
        marks: 1,
        markCode: "B",
      },
      {
        reasoning:
          "Criterion C (Producing text): add resolution — what happened to the treasure? How does Sam feel?",
        marks: 1,
        markCode: "C",
      },
      {
        reasoning:
          "Criterion A (Analysing): a satisfying ending resolves the problem and shows character change.",
        marks: 1,
        markCode: "A",
      },
    ],
    "Replace 'The end.' with a resolution — e.g. 'Sam shared the treasure with his friends, and they were rich beyond measure.'",
    {
      title: "The Ending",
      author: "Written for Akademik Space",
      text: "Sam found treasure. He was happy. The end.",
    },
  ),
  mcq(
    "mll2-u3-revising-q14",
    "foundation",
    "What does revision NOT include?",
    [
      "Improving structure",
      "Fixing spelling",
      "Adding detail",
      "Checking punctuation",
    ],
    1,
    principle(
      "convention",
      "Edit vs revise",
      "Revision is deep; spelling/punctuation are editing/proofreading.",
    ),
    "Criterion B (Organizing): spelling is proofreading, not revision — (b).",
    "**(b)** Fixing spelling",
    undefined,
    "B",
  ),
  open(
    "mll2-u3-revising-q15",
    "core",
    2,
    "Write a revision plan for this draft.",
    principle(
      "technique",
      "Revision plan",
      "Plan structural and content changes before editing.",
    ),
    [
      {
        reasoning:
          "Criterion B (Organizing): identify problems — flat list, no detail, abrupt ending.",
        marks: 1,
        markCode: "B",
      },
      {
        reasoning:
          "Criterion C (Producing text): plan fixes — group events, add sensory detail, write real ending.",
        marks: 1,
        markCode: "C",
      },
    ],
    "Plan: group events into paragraphs, add sensory detail and feelings, replace 'The end.' with a real resolution.",
    {
      title: "The Draft",
      author: "Written for Akademik Space",
      text: "I woke up. I ate breakfast. I went to school. School was boring. I went home. I did homework. I slept. The end.",
    },
  ),
  open(
    "mll2-u3-revising-q16",
    "challenge",
    5,
    "Answer all parts.",
    principle(
      "technique",
      "Structural revision",
      "Reordering events and adding detail improves flow beyond fixing errors.",
    ),
    [
      {
        part: "a",
        reasoning:
          "Criterion B (Organizing): flat chronological list with no connection or emphasis — 'school was boring' is telling, not showing.",
        marks: 2,
        markCode: "B",
      },
      {
        part: "b",
        reasoning:
          "Criterion C (Producing text): a revised version with grouping, connection and detail.",
        marks: 1,
        markCode: "C",
      },
      {
        part: "b",
        reasoning:
          "Criterion D (Using language): varied sentence structure and correct grammar.",
        marks: 1,
        markCode: "D",
      },
      {
        part: "c",
        reasoning:
          "Criterion A (Analysing): revision changed content/structure; editing only fixes errors.",
        marks: 1,
        markCode: "A",
      },
    ],
    "(a) Flat list, no grouping, telling not showing. (b) Revised with connection and detail. (c) Revision changes content; editing fixes errors.",
    {
      title: "The Draft",
      author: "Written for Akademik Space",
      text: "I woke up. I ate breakfast. I went to school. School was boring. I went home. I did homework. I slept. The end.",
    },
    [
      { label: "a", prompt: "Identify one structural problem.", marks: 2 },
      {
        label: "b",
        prompt: "Rewrite the paragraph with better structure and detail.",
        marks: 2,
      },
      {
        label: "c",
        prompt: "Explain the difference between revision and editing.",
        marks: 1,
      },
    ],
  ),
];
