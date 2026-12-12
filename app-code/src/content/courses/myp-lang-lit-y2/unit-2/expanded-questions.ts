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

export const wordClassesQuestions: Question[] = [
  mcq(
    "mll2-u2-word-classes-q5",
    "foundation",
    "In 'The teacher opened the door', what word class is 'teacher'?",
    ["Verb", "Noun", "Adjective", "Adverb"],
    1,
    principle(
      "definition",
      "Noun",
      "A noun names a person, place, thing or idea.",
    ),
    "Criterion A (Analysing): 'teacher' names a person — noun — (b).",
    "**(b)** Noun",
    undefined,
    "D",
  ),
  numeric(
    "mll2-u2-word-classes-q6",
    "foundation",
    "How many adjectives are in this sentence?",
    2,
    principle("definition", "Adjective", "Adjectives describe nouns."),
    "Criterion A (Analysing): 'noisy' and 'old' describe the dog — 2 adjectives.",
    "2",
    {
      title: "The Dog",
      author: "Written for Akademik Space",
      text: "The noisy old dog slept beside the fire.",
    },
  ),
  mcq(
    "mll2-u2-word-classes-q7",
    "core",
    "In 'She spoke softly to the child', what word class is 'softly'?",
    ["Noun", "Verb", "Adjective", "Adverb"],
    3,
    principle(
      "definition",
      "Adverb",
      "Adverbs describe verbs and often end in -ly.",
    ),
    "Criterion A (Analysing): 'softly' describes how she spoke — adverb — (d).",
    "**(d)** Adverb",
    undefined,
    "D",
  ),
  open(
    "mll2-u2-word-classes-q8",
    "core",
    2,
    "Identify the noun, verb and adjective in this sentence.",
    principle(
      "definition",
      "Word classes",
      "Nouns name, verbs act, adjectives describe nouns.",
    ),
    [
      {
        reasoning:
          "Criterion A (Analysing): noun — 'garden'; verb — 'bloomed'; adjective — 'bright'.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): 'bright' describes the flowers/garden, not the action.",
        marks: 1,
        markCode: "A",
      },
    ],
    "Noun: garden/flowers. Verb: bloomed. Adjective: bright.",
    {
      title: "The Garden",
      author: "Written for Akademik Space",
      text: "The bright flowers bloomed in the garden.",
    },
  ),
  mcq(
    "mll2-u2-word-classes-q9",
    "challenge",
    "Which verb is the strongest replacement for 'went' in 'She went to the door'?",
    ["Moved", "Travelled", "Crept", "Progressed"],
    2,
    principle(
      "technique",
      "Strong verbs",
      "Precise verbs show manner and mood.",
    ),
    "Criterion D (Using language): 'crept' suggests quiet, cautious movement — strongest here — (c).",
    "**(c)** Crept",
    undefined,
    "D",
  ),
  open(
    "mll2-u2-word-classes-q10",
    "challenge",
    3,
    "Improve this sentence by replacing weak words with stronger ones.",
    principle(
      "technique",
      "Precise word choice",
      "Stronger nouns, verbs, adjectives and adverbs create vivid writing.",
    ),
    [
      {
        reasoning:
          "Criterion D (Using language): 'went' → 'sprinted', 'stumbled' or 'strode'.",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion D (Using language): 'big' → 'enormous', 'sprawling' or a stronger noun like 'palace'.",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion C (Producing text): e.g. 'The stranger strode into the enormous hall.'",
        marks: 1,
        markCode: "C",
      },
    ],
    "e.g. 'The stranger strode into the enormous hall.'",
    {
      title: "The Hall",
      author: "Written for Akademik Space",
      text: "The man went into the big building.",
    },
  ),
  mcq(
    "mll2-u2-word-classes-q11",
    "foundation",
    "In 'The bird sang beautifully', what word class is 'beautifully'?",
    ["Noun", "Verb", "Adjective", "Adverb"],
    3,
    principle(
      "definition",
      "Adverb",
      "Adverbs describe how an action happens.",
    ),
    "Criterion A (Analysing): 'beautifully' describes how the bird sang — adverb — (d).",
    "**(d)** Adverb",
  ),
  numeric(
    "mll2-u2-word-classes-q12",
    "core",
    "How many nouns appear in this sentence?",
    3,
    principle(
      "definition",
      "Noun",
      "Nouns name people, places, things or ideas.",
    ),
    "Criterion A (Analysing): 'boy', 'ball' and 'garden' are nouns — 3.",
    "3",
    {
      title: "The Boy",
      author: "Written for Akademik Space",
      text: "The boy kicked the ball across the garden.",
    },
  ),
  open(
    "mll2-u2-word-classes-q13",
    "challenge",
    3,
    "Rewrite this sentence using stronger word classes.",
    principle(
      "technique",
      "Word precision",
      "Choose verbs and adjectives that carry exact meaning.",
    ),
    [
      {
        reasoning:
          "Criterion D (Using language): 'walked' → 'shuffled', 'crept' or 'strode'.",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion D (Using language): 'old' → 'crumbling', 'ancient' or 'weathered'.",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion C (Producing text): e.g. 'He shuffled towards the crumbling house.'",
        marks: 1,
        markCode: "C",
      },
    ],
    "e.g. 'He shuffled towards the crumbling house.'",
    {
      title: "The House",
      author: "Written for Akademik Space",
      text: "He walked to the old house.",
    },
  ),
  mcq(
    "mll2-u2-word-classes-q14",
    "foundation",
    "In 'the red car', what word class is 'red'?",
    ["Noun", "Verb", "Adjective", "Adverb"],
    2,
    principle("definition", "Adjective", "Adjectives describe nouns."),
    "Criterion A (Analysing): 'red' describes 'car' — adjective — (c).",
    "**(c)** Adjective",
  ),
  mcq(
    "mll2-u2-word-classes-q15",
    "core",
    "Why is 'sprinted' better than 'ran quickly' in a story?",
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
      "One precise verb can replace a weak verb plus adverb.",
    ),
    "Criterion D (Using language): 'sprinted' is one strong verb — more vivid and economical — (b).",
    "**(b)** One precise verb is more vivid and economical",
    undefined,
    "D",
  ),
  open(
    "mll2-u2-word-classes-q16",
    "challenge",
    5,
    "Answer all parts.",
    principle(
      "technique",
      "Word class precision",
      "Identifying word classes helps you choose stronger alternatives.",
    ),
    [
      {
        part: "a",
        reasoning:
          "Criterion A (Analysing): 'quiet' = adjective, 'mouse' = noun, 'hid' = verb, 'quickly' = adverb.",
        marks: 1,
        markCode: "A",
      },
      {
        part: "a",
        reasoning: "Criterion A (Analysing): all four labels are correct.",
        marks: 1,
        markCode: "A",
      },
      {
        part: "b",
        reasoning:
          "Criterion D (Using language): e.g. 'The timid mouse scurried away.' — stronger adjective and verb.",
        marks: 1,
        markCode: "D",
      },
      {
        part: "b",
        reasoning:
          "Criterion C (Producing text): grammar and word order remain correct.",
        marks: 1,
        markCode: "C",
      },
      {
        part: "c",
        reasoning:
          "Criterion A (Analysing): precise words paint a clearer picture than general ones.",
        marks: 1,
        markCode: "A",
      },
    ],
    "(a) quiet=adj, mouse=noun, hid=verb, quickly=adv. (b) e.g. 'The timid mouse scurried away.' (c) Precision makes the picture clearer.",
    {
      title: "The Mouse",
      author: "Written for Akademik Space",
      text: "The quiet mouse hid quickly.",
    },
    [
      { label: "a", prompt: "Label the word class of each word.", marks: 2 },
      {
        label: "b",
        prompt: "Rewrite the sentence with stronger words.",
        marks: 2,
      },
      { label: "c", prompt: "Explain why your changes improve it.", marks: 1 },
    ],
  ),
];

export const clausesQuestions: Question[] = [
  mcq(
    "mll2-u2-clauses-q5",
    "foundation",
    "How many clauses are in 'When the rain stopped, we went outside'?",
    ["One", "Two", "Three", "Four"],
    1,
    principle("definition", "Clause", "A clause has a subject and a verb."),
    "Criterion A (Analysing): 'When the rain stopped' + 'we went outside' = two clauses — (b).",
    "**(b)** Two",
    undefined,
    "D",
  ),
  numeric(
    "mll2-u2-clauses-q6",
    "foundation",
    "How many conjunctions join the clauses in this sentence?",
    1,
    principle(
      "convention",
      "Conjunctions",
      "Conjunctions join clauses or ideas.",
    ),
    "Criterion A (Analysing): 'and' joins the two clauses — 1 conjunction.",
    "1",
    {
      title: "The Sentence",
      author: "Written for Akademik Space",
      text: "The bell rang, and the students rushed out.",
    },
  ),
  mcq(
    "mll2-u2-clauses-q7",
    "core",
    "Which sentence is complex?",
    [
      "She smiled and left.",
      "Because she smiled, he relaxed.",
      "She smiled; he relaxed.",
      "She smiled.",
    ],
    1,
    principle(
      "definition",
      "Complex sentence",
      "A complex sentence joins a dependent clause to a main clause.",
    ),
    "Criterion A (Analysing): 'Because she smiled' depends on 'he relaxed' — complex — (b).",
    "**(b)** Because she smiled, he relaxed.",
    undefined,
    "D",
  ),
  open(
    "mll2-u2-clauses-q8",
    "core",
    2,
    "Combine these into one compound sentence.",
    principle(
      "convention",
      "Compound sentence",
      "Join two independent clauses with a coordinating conjunction.",
    ),
    [
      {
        reasoning:
          "Criterion D (Using language): 'The sun came out, and the snow began to melt.'",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion D (Using language): 'so' also works — 'The sun came out, so the snow began to melt.'",
        marks: 1,
        markCode: "D",
      },
    ],
    "The sun came out, and the snow began to melt.",
    {
      title: "The Weather",
      author: "Written for Akademik Space",
      text: "The sun came out. The snow began to melt.",
    },
  ),
  mcq(
    "mll2-u2-clauses-q9",
    "challenge",
    "In 'Although she was tired, she kept working', which part is the dependent clause?",
    [
      "She was tired",
      "She kept working",
      "Although she was tired",
      "The whole sentence",
    ],
    2,
    principle(
      "definition",
      "Dependent clause",
      "A dependent clause cannot stand alone as a sentence.",
    ),
    "Criterion A (Analysing): 'Although she was tired' depends on the main clause — (c).",
    "**(c)** Although she was tired",
  ),
  open(
    "mll2-u2-clauses-q10",
    "challenge",
    3,
    "Rewrite these choppy sentences as one complex sentence.",
    principle(
      "technique",
      "Sentence combining",
      "Subordinating conjunctions link ideas with logic.",
    ),
    [
      {
        reasoning:
          "Criterion D (Using language): e.g. 'Because it was late and I was tired, I went straight to bed.'",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion B (Organizing): causes are subordinated to the main action.",
        marks: 1,
        markCode: "B",
      },
      {
        reasoning:
          "Criterion C (Producing text): the combined sentence flows more smoothly than the choppy original.",
        marks: 1,
        markCode: "C",
      },
    ],
    "e.g. 'Because it was late and I was tired, I went straight to bed.'",
    {
      title: "The Evening",
      author: "Written for Akademik Space",
      text: "It was late. I was tired. I went to bed.",
    },
  ),
  mcq(
    "mll2-u2-clauses-q11",
    "foundation",
    "Which is a simple sentence?",
    [
      "She ran and he walked.",
      "Although it rained, we played.",
      "The dog barked.",
      "When she called, I answered.",
    ],
    2,
    principle(
      "definition",
      "Simple sentence",
      "A simple sentence has one independent clause.",
    ),
    "Criterion A (Analysing): 'The dog barked' has one clause — (c).",
    "**(c)** The dog barked.",
  ),
  numeric(
    "mll2-u2-clauses-q12",
    "core",
    "How many clauses are in this sentence?",
    3,
    principle("definition", "Clause", "Each subject-verb group is a clause."),
    "Criterion A (Analysing): 'I ran', 'I saw', 'I stopped' = 3 clauses joined by 'and' — 3.",
    "3",
    {
      title: "The Park",
      author: "Written for Akademik Space",
      text: "I ran to the park, I saw my friends, and I stopped to talk.",
    },
  ),
  numeric(
    "mll2-u2-clauses-q13",
    "challenge",
    "How many clauses are in this paragraph?",
    4,
    principle("definition", "Clause", "Each subject-verb group is a clause."),
    "Criterion A (Analysing): 'She woke early', 'It was raining', 'She stayed inside', 'She read a book' = 4 clauses.",
    "4",
    {
      title: "The Morning",
      author: "Written for Akademik Space",
      text: "She woke early. It was raining. She stayed inside. She read a book.",
    },
  ),
  mcq(
    "mll2-u2-clauses-q14",
    "foundation",
    "Which conjunction best joins contrasting ideas?",
    ["And", "But", "So", "Because"],
    1,
    principle(
      "convention",
      "Coordinating conjunctions",
      "'But' signals contrast.",
    ),
    "Criterion D (Using language): 'but' joins contrasting ideas — (b).",
    "**(b)** But",
    undefined,
    "D",
  ),
  open(
    "mll2-u2-clauses-q15",
    "core",
    2,
    "Write one compound sentence and one complex sentence about the same event.",
    principle(
      "convention",
      "Sentence types",
      "Compound joins equal clauses; complex subordinates one clause.",
    ),
    [
      {
        reasoning:
          "Criterion D (Using language): compound — 'The rain stopped, and we went outside.'",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion D (Using language): complex — 'When the rain stopped, we went outside.'",
        marks: 1,
        markCode: "D",
      },
    ],
    "Compound: 'The rain stopped, and we went outside.' Complex: 'When the rain stopped, we went outside.'",
  ),
  open(
    "mll2-u2-clauses-q16",
    "challenge",
    5,
    "Answer all parts.",
    principle(
      "technique",
      "Sentence variety",
      "Simple, compound and complex sentences serve different purposes.",
    ),
    [
      {
        part: "a",
        reasoning:
          "Criterion D (Using language): a simple sentence — 'The wind blew.'",
        marks: 1,
        markCode: "D",
      },
      {
        part: "b",
        reasoning:
          "Criterion D (Using language): a compound sentence — 'The wind blew, but the sky stayed clear.'",
        marks: 2,
        markCode: "D",
      },
      {
        part: "c",
        reasoning:
          "Criterion D (Using language): a complex sentence — 'Although the wind blew, the sky stayed clear.'",
        marks: 2,
        markCode: "D",
      },
    ],
    "(a) 'The wind blew.' (b) 'The wind blew, but the sky stayed clear.' (c) 'Although the wind blew, the sky stayed clear.'",
    undefined,
    [
      { label: "a", prompt: "Write one simple sentence.", marks: 1 },
      {
        label: "b",
        prompt: "Write a compound sentence using 'but' or 'so'.",
        marks: 2,
      },
      {
        label: "c",
        prompt:
          "Write a complex sentence using 'although', 'because' or 'when'.",
        marks: 2,
      },
    ],
  ),
];

export const tensesQuestions: Question[] = [
  mcq(
    "mll2-u2-tenses-q5",
    "foundation",
    "Which sentence is in the future tense?",
    [
      "She walks to school.",
      "She walked to school.",
      "She will walk to school.",
      "She is walking to school.",
    ],
    2,
    principle(
      "definition",
      "Future tense",
      "Future tense uses 'will' or 'is going to' for actions that will happen.",
    ),
    "Criterion D (Using language): 'will walk' signals future — (c).",
    "**(c)** She will walk to school.",
    undefined,
    "D",
  ),
  numeric(
    "mll2-u2-tenses-q6",
    "foundation",
    "How many past-tense verbs appear in this sentence?",
    2,
    principle(
      "definition",
      "Past tense",
      "Past tense verbs describe completed actions.",
    ),
    "Criterion D (Using language): 'walked' and 'ate' are past tense — 2.",
    "2",
    {
      title: "The Morning",
      author: "Written for Akademik Space",
      text: "She walked to the shop and ate a sandwich.",
    },
  ),
  mcq(
    "mll2-u2-tenses-q7",
    "core",
    "Which time expression signals the past tense?",
    ["Tomorrow", "Every day", "Last week", "Next year"],
    2,
    principle(
      "convention",
      "Time signals",
      "'Last week', 'yesterday' and 'ago' signal past tense.",
    ),
    "Criterion D (Using language): 'last week' is a past-time signal — (c).",
    "**(c)** Last week",
    undefined,
    "D",
  ),
  open(
    "mll2-u2-tenses-q8",
    "core",
    2,
    "Rewrite this sentence in the past tense.",
    principle(
      "convention",
      "Tense conversion",
      "Change the verb to its past form and keep time signals consistent.",
    ),
    [
      {
        reasoning:
          "Criterion D (Using language): 'We ate dinner at six.' — 'eat' becomes 'ate'.",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion D (Using language): if keeping 'every day', it describes a repeated past habit — acceptable.",
        marks: 1,
        markCode: "D",
      },
    ],
    "We ate dinner at six.",
    {
      title: "The Sentence",
      author: "Written for Akademik Space",
      text: "We eat dinner at six.",
    },
  ),
  mcq(
    "mll2-u2-tenses-q9",
    "challenge",
    "Which sentence correctly uses the future tense?",
    [
      "Tomorrow, we go to the museum.",
      "Tomorrow, we will go to the museum.",
      "Tomorrow, we went to the museum.",
      "Tomorrow, we are going to went to the museum.",
    ],
    1,
    principle(
      "convention",
      "Future tense",
      "'Will' + base verb or 'is going to' + base verb.",
    ),
    "Criterion D (Using language): 'will go' is correct future — (b).",
    "**(b)** Tomorrow, we will go to the museum.",
    undefined,
    "D",
  ),
  open(
    "mll2-u2-tenses-q10",
    "challenge",
    3,
    "Fix the tense consistency in this paragraph.",
    principle(
      "convention",
      "Tense consistency",
      "Keep one tense unless there is a clear reason to change.",
    ),
    [
      {
        reasoning:
          "Criterion D (Using language): 'last night' signals past — all verbs must be past.",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion D (Using language): corrected — 'Last night, I watched a film. I ate popcorn. I went to bed early.'",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion B (Organizing): consistent tense keeps the timeline clear.",
        marks: 1,
        markCode: "B",
      },
    ],
    "Last night, I watched a film. I ate popcorn. I went to bed early.",
    {
      title: "Last Night",
      author: "Written for Akademik Space",
      text: "Last night, I watch a film. I eat popcorn. I go to bed early.",
    },
  ),
  mcq(
    "mll2-u2-tenses-q11",
    "foundation",
    "Which sentence is in the present tense?",
    [
      "She sings every morning.",
      "She sang yesterday.",
      "She will sing tomorrow.",
      "She is singing now.",
    ],
    0,
    principle(
      "definition",
      "Present tense",
      "Present tense describes actions happening now or regularly.",
    ),
    "Criterion D (Using language): 'sings every morning' is a regular present action — (a).",
    "**(a)** She sings every morning.",
    undefined,
    "D",
  ),
  numeric(
    "mll2-u2-tenses-q12",
    "core",
    "How many past-tense verbs appear in this sentence?",
    3,
    principle(
      "definition",
      "Past tense",
      "Past tense verbs describe completed actions.",
    ),
    "Criterion D (Using language): 'walked', 'saw' and 'stopped' are past — 3.",
    "3",
    {
      title: "The Walk",
      author: "Written for Akademik Space",
      text: "She walked to the park, saw her friend, and stopped to talk.",
    },
  ),
  numeric(
    "mll2-u2-tenses-q13",
    "challenge",
    "How many past-tense verbs appear in this passage?",
    3,
    principle(
      "definition",
      "Past tense",
      "Past tense verbs describe completed actions.",
    ),
    "Criterion D (Using language): 'walked', 'pulled' and 'looked' are past tense — 3.",
    "3",
    {
      title: "The Choice",
      author: "Written for Akademik Space",
      text: "She walked to the edge of the cliff. The wind pulled at her coat. She looked down.",
    },
  ),
  mcq(
    "mll2-u2-tenses-q14",
    "foundation",
    "Which is correct future tense?",
    [
      "I going to call you.",
      "I will call you.",
      "I will called you.",
      "I am call you.",
    ],
    1,
    principle("convention", "Future tense", "Use 'will' + base verb."),
    "Criterion D (Using language): 'will call' is correct — (b).",
    "**(b)** I will call you.",
    undefined,
    "D",
  ),
  open(
    "mll2-u2-tenses-q15",
    "core",
    2,
    "Rewrite this paragraph in the future tense.",
    principle(
      "convention",
      "Tense conversion",
      "Change verbs to future forms and adjust time words.",
    ),
    [
      {
        reasoning:
          "Criterion D (Using language): 'Tomorrow, we will visit the museum. We will see the dinosaur exhibit.'",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion D (Using language): 'will' + base verb throughout; time word 'tomorrow' signals future.",
        marks: 1,
        markCode: "D",
      },
    ],
    "Tomorrow, we will visit the museum. We will see the dinosaur exhibit.",
    {
      title: "The Trip",
      author: "Written for Akademik Space",
      text: "We visit the museum tomorrow. We see the dinosaur exhibit.",
    },
  ),
  open(
    "mll2-u2-tenses-q16",
    "challenge",
    5,
    "Answer all parts.",
    principle(
      "convention",
      "Tense usage",
      "Different tenses serve different purposes in writing.",
    ),
    [
      {
        part: "a",
        reasoning:
          "Criterion D (Using language): a past tense sentence — 'We visited the beach last summer.'",
        marks: 1,
        markCode: "D",
      },
      {
        part: "b",
        reasoning:
          "Criterion D (Using language): a present tense version — 'We visit the beach every summer.'",
        marks: 1,
        markCode: "D",
      },
      {
        part: "c",
        reasoning:
          "Criterion D (Using language): a future tense version — 'We will visit the beach next summer.'",
        marks: 1,
        markCode: "D",
      },
      {
        part: "d",
        reasoning:
          "Criterion A (Analysing): past tense dominates stories because they retell events.",
        marks: 1,
        markCode: "A",
      },
      {
        part: "d",
        reasoning:
          "Criterion A (Analysing): present tense can create immediacy but past is the convention.",
        marks: 1,
        markCode: "A",
      },
    ],
    "(a) 'We visited...' (b) 'We visit...' (c) 'We will visit...' (d) Past tense — stories retell events.",
    undefined,
    [
      {
        label: "a",
        prompt: "Write a sentence in the past tense about a holiday.",
        marks: 1,
      },
      {
        label: "b",
        prompt: "Write the same event in the present tense.",
        marks: 1,
      },
      {
        label: "c",
        prompt: "Write the same event in the future tense.",
        marks: 1,
      },
      {
        label: "d",
        prompt: "Explain which tense is most common in stories and why.",
        marks: 2,
      },
    ],
  ),
];

export const tenseConsistencyQuestions: Question[] = [
  mcq(
    "mll2-u2-tense-consistency-q5",
    "foundation",
    "What does past perfect ('had seen') show?",
    [
      "An action happening now",
      "An action completed before another past action",
      "A future plan",
      "A repeated habit",
    ],
    1,
    principle(
      "technique",
      "Past perfect",
      "Past perfect places an action earlier than the main past-time event.",
    ),
    "Criterion A (Analysing): 'had seen' marks an earlier completed action — (b).",
    "**(b)** An action completed before another past action",
  ),
  numeric(
    "mll2-u2-tense-consistency-q6",
    "foundation",
    "How many flashback signals appear in this passage?",
    2,
    principle(
      "technique",
      "Flashback signals",
      "Time phrases like 'years earlier' signal a shift backward.",
    ),
    "Criterion A (Analysing): 'years earlier' and 'when she was young' are two flashback signals — 2.",
    "2",
    {
      title: "The Memory",
      author: "Written for Akademik Space",
      text: "Years earlier, when she was young, she had never seen snow. Now it fell softly outside her window.",
    },
  ),
  mcq(
    "mll2-u2-tense-consistency-q7",
    "core",
    "Why might a writer use 'She had never seen snow' instead of 'She never saw snow'?",
    [
      "To make it sound more formal",
      "To show the seeing happened before the main past-time event",
      "To confuse the reader",
      "To change the subject",
    ],
    1,
    principle(
      "technique",
      "Past perfect",
      "Past perfect marks an earlier experience before the narrative present.",
    ),
    "Criterion A (Analysing): 'had never seen' places the experience before 'now' — (b).",
    "**(b)** To show the seeing happened before the main past-time event",
  ),
  open(
    "mll2-u2-tense-consistency-q8",
    "core",
    2,
    "Explain the function of 'had left' in this sentence.",
    principle(
      "technique",
      "Past perfect",
      "Past perfect shows an action completed before another past action.",
    ),
    [
      {
        reasoning:
          "Criterion D (Using language): 'had left' shows the leaving happened before she arrived — earlier on the timeline.",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion A (Analysing): simple 'left' would suggest simultaneous timing, which is less accurate.",
        marks: 1,
        markCode: "A",
      },
    ],
    "'Had left' places the departure before her arrival — an earlier completed action.",
    {
      title: "The Arrival",
      author: "Written for Akademik Space",
      text: "When she arrived, he had already left for work.",
    },
  ),
  mcq(
    "mll2-u2-tense-consistency-q9",
    "challenge",
    "In reported speech, what usually happens to the tense?",
    [
      "It stays exactly the same",
      "It shifts back one step",
      "It always becomes future",
      "It disappears",
    ],
    1,
    principle(
      "convention",
      "Reported speech backshift",
      "Reported speech often shifts tense back one step.",
    ),
    "Criterion D (Using language): 'am' → 'was', 'will' → 'would' — backshift — (b).",
    "**(b)** It shifts back one step",
    undefined,
    "D",
  ),
  open(
    "mll2-u2-tense-consistency-q10",
    "challenge",
    3,
    "Explain how the tense choices create the flashback effect.",
    principle(
      "technique",
      "Tense and flashback",
      "Past perfect marks earlier events within a past narrative.",
    ),
    [
      {
        reasoning:
          "Criterion A (Analysing): 'was' sets the main narrative time — now.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): 'had been' and 'had found' mark earlier childhood events — a flashback.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): the shift signals memory — the reader understands these are past experiences.",
        marks: 1,
        markCode: "A",
      },
    ],
    "Simple past sets 'now'; past perfect ('had been', 'had found') marks the earlier childhood events — a flashback.",
    {
      title: "The Shell",
      author: "Written for Akademik Space",
      text: "Tom was twenty now. Ten years earlier, he had been a boy who collected shells. That summer, he had found a strange grey one.",
    },
  ),
  mcq(
    "mll2-u2-tense-consistency-q11",
    "foundation",
    "Which phrase signals a flashback?",
    ["Right now", "Years earlier", "Next week", "Every morning"],
    1,
    principle(
      "convention",
      "Flashback signals",
      "Time phrases like 'years earlier' signal a shift backward.",
    ),
    "Criterion A (Analysing): 'years earlier' points to past events — (b).",
    "**(b)** Years earlier",
  ),
  numeric(
    "mll2-u2-tense-consistency-q12",
    "core",
    "How many past-perfect verbs appear in this passage?",
    2,
    principle(
      "technique",
      "Past perfect",
      "Past perfect uses 'had' + past participle.",
    ),
    "Criterion D (Using language): 'had left' and 'had forgotten' are past perfect — 2.",
    "2",
    {
      title: "The Letter",
      author: "Written for Akademik Space",
      text: "She opened the letter. He had left years ago and had forgotten to say goodbye.",
    },
  ),
  open(
    "mll2-u2-tense-consistency-q13",
    "challenge",
    3,
    "Rewrite this passage to keep the tense consistent.",
    principle(
      "convention",
      "Tense consistency",
      "Keep one tense unless there is a reason to change.",
    ),
    [
      {
        reasoning:
          "Criterion D (Using language): 'last summer' signals past — all verbs must be past.",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion D (Using language): corrected — 'Last summer, we visited the coast. We swam every day. We watched the sunset.'",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion B (Organizing): consistent past tense keeps the timeline clear.",
        marks: 1,
        markCode: "B",
      },
    ],
    "Last summer, we visited the coast. We swam every day. We watched the sunset.",
    {
      title: "Last Summer",
      author: "Written for Akademik Space",
      text: "Last summer, we visit the coast. We swim every day. We watch the sunset.",
    },
  ),
  mcq(
    "mll2-u2-tense-consistency-q14",
    "foundation",
    "Which is correct reported speech?",
    [
      "She said she is happy.",
      "She said she was happy.",
      "She said she will be happy.",
      "She said she am happy.",
    ],
    1,
    principle(
      "convention",
      "Reported speech",
      "Reported speech shifts tense back — 'am' → 'was'.",
    ),
    "Criterion D (Using language): 'was' is the backshifted form — (b).",
    "**(b)** She said she was happy.",
    undefined,
    "D",
  ),
  mcq(
    "mll2-u2-tense-consistency-q15",
    "core",
    "Why does the writer use 'had found' instead of 'found'?",
    [
      "To make it sound more formal",
      "To show the finding happened before the main past-time event",
      "To confuse the reader",
      "To change the subject",
    ],
    1,
    principle(
      "technique",
      "Past perfect",
      "Past perfect shows an earlier completed action.",
    ),
    "Criterion D (Using language): 'had found' places the discovery before 'when he opened the drawer' — (b).",
    "**(b)** To show the finding happened before the main past-time event",
    {
      title: "The Discovery",
      author: "Written for Akademik Space",
      text: "When he opened the drawer, he had already found the letter years before.",
    },
    "D",
  ),
  open(
    "mll2-u2-tense-consistency-q16",
    "challenge",
    5,
    "Answer all parts.",
    principle(
      "technique",
      "Tense in narrative",
      "Tense positions events on a timeline and creates effects.",
    ),
    [
      {
        part: "a",
        reasoning:
          "Criterion D (Using language): main narrative is simple past — 'stood', 'pulled', 'realized'.",
        marks: 1,
        markCode: "D",
      },
      {
        part: "b",
        reasoning:
          "Criterion A (Analysing): 'had brought' places the arrival before her current moment.",
        marks: 2,
        markCode: "A",
      },
      {
        part: "c",
        reasoning:
          "Criterion A (Analysing): past perfect creates layering — present shock over past events.",
        marks: 2,
        markCode: "A",
      },
    ],
    "(a) Simple past. (b) 'had brought' = earlier event. (c) Tense layering mirrors emotional reveal.",
    {
      title: "The Return",
      author: "Written for Akademik Space",
      text: "Amara stood at the station. The train that had brought her father home pulled in — but it was empty.",
    },
    [
      { label: "a", prompt: "Identify the main narrative tense.", marks: 1 },
      {
        label: "b",
        prompt: "Explain the function of 'had brought'.",
        marks: 2,
      },
      {
        label: "c",
        prompt: "Explain how the tense creates emotional effect.",
        marks: 2,
      },
    ],
  ),
];

export const pronounsQuestions: Question[] = [
  mcq(
    "mll2-u2-pronouns-q5",
    "foundation",
    "Which pronoun correctly completes: '___ saw the bird'? (referring to Ana)",
    ["Her", "She", "Hers", "Him"],
    1,
    principle(
      "convention",
      "Pronoun case",
      "Subject pronouns do the action; object pronouns receive it.",
    ),
    "Criterion D (Using language): 'She saw' — subject pronoun — (b).",
    "**(b)** She",
    undefined,
    "D",
  ),
  numeric(
    "mll2-u2-pronouns-q6",
    "foundation",
    "How many pronouns appear in this sentence?",
    3,
    principle("definition", "Pronoun", "Pronouns replace nouns."),
    "Criterion D (Using language): 'She', 'it' and 'her' are pronouns — 3.",
    "3",
    {
      title: "The Sentence",
      author: "Written for Akademik Space",
      text: "She picked up the book and gave it to her friend.",
    },
  ),
  mcq(
    "mll2-u2-pronouns-q7",
    "core",
    "Which is correct?",
    [
      "Me and Tom went home.",
      "Tom and I went home.",
      "Him and me went home.",
      "Me went home.",
    ],
    1,
    principle(
      "convention",
      "Pronoun case",
      "Subjects need subject pronouns — 'I', not 'me'.",
    ),
    "Criterion D (Using language): 'Tom and I went' uses subject pronouns — (b).",
    "**(b)** Tom and I went home.",
    undefined,
    "D",
  ),
  open(
    "mll2-u2-pronouns-q8",
    "core",
    2,
    "Rewrite this sentence using pronouns to avoid repetition.",
    principle(
      "technique",
      "Pronoun use",
      "Pronouns replace repeated nouns for smoother writing.",
    ),
    [
      {
        reasoning:
          "Criterion D (Using language): 'Maria picked up the book. She opened it and read it.'",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion D (Using language): 'she' = Maria, 'it' = book — references are clear.",
        marks: 1,
        markCode: "D",
      },
    ],
    "Maria picked up the book. She opened it and read it.",
    {
      title: "The Book",
      author: "Written for Akademik Space",
      text: "Maria picked up the book. Maria opened the book. Maria read the book.",
    },
  ),
  mcq(
    "mll2-u2-pronouns-q9",
    "challenge",
    "Why is 'When Ana met Lena, she was happy' confusing?",
    [
      "It uses too many pronouns",
      "'She' could refer to Ana or Lena",
      "It has no verb",
      "It is too short",
    ],
    1,
    principle(
      "technique",
      "Pronoun reference",
      "Pronouns must clearly refer to one specific noun.",
    ),
    "Criterion A (Analysing): 'she' is ambiguous — Ana or Lena? — (b).",
    "**(b)** 'She' could refer to Ana or Lena",
  ),
  open(
    "mll2-u2-pronouns-q10",
    "challenge",
    3,
    "Fix this ambiguous sentence.",
    principle(
      "technique",
      "Clear pronoun reference",
      "Repeat the noun or restructure to remove ambiguity.",
    ),
    [
      {
        reasoning:
          "Criterion A (Analysing): 'he' is unclear — could be Leo or Omar.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion D (Using language): fix by repeating the noun — 'When Leo met Omar, Leo was wearing a red hat.'",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion B (Organizing): clear reference helps the reader know who does what.",
        marks: 1,
        markCode: "B",
      },
    ],
    "'When Leo met Omar, Leo was wearing a red hat.' — repeating 'Leo' removes ambiguity.",
    {
      title: "The Meeting",
      author: "Written for Akademik Space",
      text: "When Leo met Omar, he was wearing a red hat.",
    },
  ),
  mcq(
    "mll2-u2-pronouns-q11",
    "foundation",
    "Which pronoun is an object pronoun?",
    ["She", "He", "They", "Them"],
    3,
    principle(
      "definition",
      "Object pronoun",
      "Object pronouns receive the action — me, him, her, us, them.",
    ),
    "Criterion D (Using language): 'them' is an object pronoun — (d).",
    "**(d)** Them",
    undefined,
    "D",
  ),
  numeric(
    "mll2-u2-pronouns-q12",
    "core",
    "How many pronouns need to be replaced to remove ambiguity in this sentence?",
    1,
    principle(
      "technique",
      "Pronoun reference",
      "Ambiguous pronouns should be replaced with clear nouns.",
    ),
    "Criterion A (Analysing): 'she' is ambiguous — 1 pronoun needs replacing.",
    "1",
    {
      title: "The Ambiguous Sentence",
      author: "Written for Akademik Space",
      text: "When Priya met Sara, she was wearing a blue coat.",
    },
  ),
  numeric(
    "mll2-u2-pronouns-q13",
    "challenge",
    "How many pronouns appear in this passage?",
    2,
    principle("definition", "Pronoun", "Pronouns replace nouns."),
    "Criterion D (Using language): 'She' appears twice — once for Lena and once continuing the reference — 2 pronouns.",
    "2",
    {
      title: "The Meeting",
      author: "Written for Akademik Space",
      text: "Ana met Lena at the gate. She was wearing a blue coat and carrying a bag. She smiled at Ana.",
    },
  ),
  mcq(
    "mll2-u2-pronouns-q14",
    "foundation",
    "Which sentence uses a pronoun correctly?",
    [
      "Me went to the shop.",
      "I went to the shop.",
      "Him went to the shop.",
      "Us went to the shop.",
    ],
    1,
    principle(
      "convention",
      "Pronoun case",
      "Subjects need subject pronouns — I, he, she, we, they.",
    ),
    "Criterion D (Using language): 'I went' uses the correct subject pronoun — (b).",
    "**(b)** I went to the shop.",
    undefined,
    "D",
  ),
  open(
    "mll2-u2-pronouns-q15",
    "core",
    2,
    "Rewrite this sentence to avoid repeating the noun.",
    principle(
      "technique",
      "Pronoun use",
      "Pronouns replace repeated nouns for smoother writing.",
    ),
    [
      {
        reasoning:
          "Criterion D (Using language): 'The dog barked. It ran to the gate. It waited there.'",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion D (Using language): 'it' clearly refers to 'the dog' — references are clear.",
        marks: 1,
        markCode: "D",
      },
    ],
    "The dog barked. It ran to the gate. It waited there.",
    {
      title: "The Dog",
      author: "Written for Akademik Space",
      text: "The dog barked. The dog ran to the gate. The dog waited there.",
    },
  ),
  open(
    "mll2-u2-pronouns-q16",
    "challenge",
    5,
    "Answer all parts.",
    principle(
      "convention",
      "Pronoun case and reference",
      "Use correct pronoun case and clear references.",
    ),
    [
      {
        part: "a",
        reasoning:
          "Criterion D (Using language): 'She and I went to the shop' or 'We went to the shop'.",
        marks: 2,
        markCode: "D",
      },
      {
        part: "b",
        reasoning:
          "Criterion D (Using language): 'The twins played football. They scored a goal. They celebrated.'",
        marks: 2,
        markCode: "D",
      },
      {
        part: "c",
        reasoning:
          "Criterion A (Analysing): 'I' is a subject pronoun; 'me' is an object pronoun — subjects need 'I'.",
        marks: 1,
        markCode: "A",
      },
    ],
    "(a) 'She and I went...' or 'We went...'. (b) 'They scored... They celebrated.' (c) 'I' is subject; 'me' is object.",
    undefined,
    [
      {
        label: "a",
        prompt: "Correct: 'Her and me went to the shop.'",
        marks: 2,
      },
      {
        label: "b",
        prompt:
          "Rewrite using pronouns: 'The twins played. The twins scored. The twins celebrated.'",
        marks: 2,
      },
      { label: "c", prompt: "Explain why 'Me and Sam' is wrong.", marks: 1 },
    ],
  ),
];

export const reportedSpeechQuestions: Question[] = [
  mcq(
    "mll2-u2-reported-speech-q5",
    "foundation",
    "Which is reported speech?",
    [
      "'I am happy,' she said.",
      "She said she was happy.",
      "'Are you happy?' he asked.",
      "She shouted 'Hooray!'",
    ],
    1,
    principle(
      "convention",
      "Reported speech",
      "Reported speech has no speech marks and shifts pronouns/tenses.",
    ),
    "Criterion D (Using language): 'She said she was happy' is reported — (b).",
    "**(b)** She said she was happy.",
    undefined,
    "D",
  ),
  numeric(
    "mll2-u2-reported-speech-q6",
    "foundation",
    "How many changes are made when reporting 'I will come tomorrow'?",
    3,
    principle(
      "convention",
      "Reported speech shifts",
      "Pronouns, tenses and time words all shift.",
    ),
    "Criterion D (Using language): 'I'→'she', 'will'→'would', 'tomorrow'→'the next day' — 3 changes.",
    "3",
  ),
  mcq(
    "mll2-u2-reported-speech-q7",
    "core",
    "In reported speech, 'will' usually becomes...",
    ["Will", "Would", "Shall", "Can"],
    1,
    principle(
      "convention",
      "Reported speech shifts",
      "'Will' shifts back to 'would'.",
    ),
    "Criterion D (Using language): 'will' → 'would' — (b).",
    "**(b)** Would",
    undefined,
    "D",
  ),
  open(
    "mll2-u2-reported-speech-q8",
    "core",
    2,
    "Report this direct speech.",
    principle(
      "convention",
      "Reported speech",
      "Shift pronouns, tenses and time words.",
    ),
    [
      {
        reasoning:
          "Criterion D (Using language): 'Ben said he couldn't come that day.'",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion D (Using language): 'I'→'he', 'can't'→'couldn't', 'today'→'that day'.",
        marks: 1,
        markCode: "D",
      },
    ],
    "Ben said he couldn't come that day.",
    {
      title: "The Speech",
      author: "Written for Akademik Space",
      text: "'I can't come today,' said Ben.",
    },
  ),
  mcq(
    "mll2-u2-reported-speech-q9",
    "challenge",
    "Which is correct reported speech for a question?",
    [
      "He asked where do you live.",
      "He asked where I lived.",
      "He asked where did I live.",
      "He asked where I live?",
    ],
    1,
    principle(
      "convention",
      "Reported questions",
      "Questions become statements — no inversion or question mark.",
    ),
    "Criterion D (Using language): 'where I lived' — statement order — (b).",
    "**(b)** He asked where I lived.",
    undefined,
    "D",
  ),
  open(
    "mll2-u2-reported-speech-q10",
    "challenge",
    3,
    "Convert this to reported speech and explain each change.",
    principle(
      "convention",
      "Reported speech",
      "Shift pronouns, tenses and time words; questions become statements.",
    ),
    [
      {
        reasoning:
          "Criterion D (Using language): 'The stranger asked where I lived.'",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion D (Using language): 'you'→'I', 'do live'→'lived' — pronoun and tense shifts.",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion A (Analysing): question word order removed — reported questions follow statement order.",
        marks: 1,
        markCode: "A",
      },
    ],
    "The stranger asked where I lived. — 'you'→'I', 'do'→past, statement order.",
    {
      title: "The Question",
      author: "Written for Akademik Space",
      text: "'Where do you live?' asked the stranger.",
    },
  ),
  mcq(
    "mll2-u2-reported-speech-q11",
    "foundation",
    "What marks reported speech?",
    [
      "Speech marks",
      "No speech marks and shifted pronouns/tenses",
      "Exclamation marks",
      "Question marks only",
    ],
    1,
    principle(
      "convention",
      "Reported speech",
      "Reported speech has no quotation marks and uses shifts.",
    ),
    "Criterion D (Using language): no speech marks + shifts — (b).",
    "**(b)** No speech marks and shifted pronouns/tenses",
    undefined,
    "D",
  ),
  numeric(
    "mll2-u2-reported-speech-q12",
    "core",
    "How many pronouns change when reporting 'I will help you'?",
    2,
    principle(
      "convention",
      "Reported speech shifts",
      "Pronouns change to match the reporter's perspective.",
    ),
    "Criterion D (Using language): 'I'→'he/she' and 'you'→'me/him/her' — 2 pronoun changes.",
    "2",
  ),
  open(
    "mll2-u2-reported-speech-q13",
    "challenge",
    3,
    "Report this dialogue and explain the changes.",
    principle(
      "convention",
      "Reported speech",
      "Shift pronouns, tenses and time words; use reporting verbs.",
    ),
    [
      {
        reasoning:
          "Criterion D (Using language): 'Maya said she would finish her homework that night.'",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion D (Using language): 'I'→'she', 'will'→'would', 'tonight'→'that night'.",
        marks: 1,
        markCode: "D",
      },
      {
        reasoning:
          "Criterion A (Analysing): 'said' signals relayed speech — no quotation marks needed.",
        marks: 1,
        markCode: "A",
      },
    ],
    "Maya said she would finish her homework that night. — 'I'→'she', 'will'→'would', 'tonight'→'that night'.",
    {
      title: "The Homework",
      author: "Written for Akademik Space",
      text: "'I will finish my homework tonight,' said Maya.",
    },
  ),
  mcq(
    "mll2-u2-reported-speech-q14",
    "foundation",
    "In reported speech, 'tomorrow' usually becomes...",
    ["Tomorrow", "Today", "The next day", "Yesterday"],
    2,
    principle(
      "convention",
      "Reported speech shifts",
      "Time words shift — 'tomorrow' → 'the next day'.",
    ),
    "Criterion D (Using language): 'tomorrow' → 'the next day' — (c).",
    "**(c)** The next day",
    undefined,
    "D",
  ),
  mcq(
    "mll2-u2-reported-speech-q15",
    "core",
    "Which is correct reported speech for 'Can you help me?' asked Tom?",
    [
      "Tom asked can you help me.",
      "Tom asked if I could help him.",
      "Tom asked where I live.",
      "Tom asked if you could help me?",
    ],
    1,
    principle(
      "convention",
      "Reported speech",
      "Shift pronouns, tenses and time words; questions become statements.",
    ),
    "Criterion D (Using language): 'you'→'I', 'me'→'him', 'can'→'could', statement order — (b).",
    "**(b)** Tom asked if I could help him.",
    {
      title: "The Request",
      author: "Written for Akademik Space",
      text: "'Can you help me?' asked Tom.",
    },
    "D",
  ),
  open(
    "mll2-u2-reported-speech-q16",
    "challenge",
    5,
    "Answer all parts.",
    principle(
      "convention",
      "Reported speech rules",
      "Shift pronouns, tenses and time words; questions become statements.",
    ),
    [
      {
        part: "a",
        reasoning:
          "Criterion D (Using language): 'Maya said she would finish her homework that night.'",
        marks: 2,
        markCode: "D",
      },
      {
        part: "b",
        reasoning:
          "Criterion D (Using language): 'Tom asked if I could help him.'",
        marks: 2,
        markCode: "D",
      },
      {
        part: "c",
        reasoning:
          "Criterion A (Analysing): reported speech distances the original words — 'said/asked' signals relaying.",
        marks: 1,
        markCode: "A",
      },
    ],
    "(a) 'Maya said she would finish her homework that night.' (b) 'Tom asked if I could help him.' (c) Reporting signals relayed speech.",
    undefined,
    [
      {
        label: "a",
        prompt: "Report: 'I will finish my homework tonight,' said Maya.",
        marks: 2,
      },
      { label: "b", prompt: "Report: 'Can you help me?' asked Tom.", marks: 2 },
      {
        label: "c",
        prompt: "Explain why reported speech uses 'said' or 'asked'.",
        marks: 1,
      },
    ],
  ),
];
