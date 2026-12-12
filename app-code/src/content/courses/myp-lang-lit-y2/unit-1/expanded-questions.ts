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

export const narrativeVoiceQuestions: Question[] = [
  mcq(
    "mll2-u1-narrative-voice-q5",
    "foundation",
    "A paragraph begins: 'We should leave before the storm reaches the harbour.' Who is speaking?",
    [
      "A single character",
      "A group including the narrator",
      "An outside reporter",
      "The author only",
    ],
    1,
    principle(
      "definition",
      "First-person plural",
      "'We' narration puts the narrator inside a group experience.",
    ),
    "Criterion A (Analysing): 'We should leave' uses first-person plural — the narrator belongs to the group — (b).",
    "**(b)** A group including the narrator",
  ),
  numeric(
    "mll2-u1-narrative-voice-q6",
    "foundation",
    "How many first-person pronouns appear in this sentence?",
    3,
    principle(
      "technique",
      "Perspective markers",
      "Pronouns reveal whether the narrator is inside or outside the story.",
    ),
    "Criterion A (Analysing): 'I', 'my' and 'me' are first-person pronouns — 3 in total.",
    "3",
    {
      title: "The Door",
      author: "Written for Akademik Space",
      text: "I heard the door open. It was my brother, and he looked at me.",
    },
  ),
  mcq(
    "mll2-u1-narrative-voice-q7",
    "core",
    "What can a third-person narrator do that a first-person narrator usually cannot?",
    [
      "Describe only the narrator's own feelings",
      "Move outside one character and describe wider events",
      "Never use names",
      "Avoid describing any setting",
    ],
    1,
    principle(
      "technique",
      "Third-person flexibility",
      "Third person can observe several characters and events beyond one person's knowledge.",
    ),
    "Criterion A (Analysing): third person stands outside the story, so it can describe more than one viewpoint — (b).",
    "**(b)** Move outside one character and describe wider events",
  ),
  open(
    "mll2-u1-narrative-voice-q8",
    "core",
    2,
    "Compare these two openings and explain one effect of each voice.",
    principle(
      "technique",
      "Narrative voice",
      "First person creates intimacy; third person creates distance and flexibility.",
    ),
    [
      {
        reasoning:
          "Criterion A (Analysing): Version 1 is first person — 'I crept'; Version 2 is third person — 'Ravi crept'.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): first person puts us inside Ravi's fear; third person lets an observer describe his actions.",
        marks: 1,
        markCode: "A",
      },
    ],
    "Version 1 = first person; Version 2 = third person. First person feels personal; third person feels more distant and objective.",
    {
      title: "Two Openings",
      author: "Written for Akademik Space",
      text: "Version 1: 'I crept down the stairs, every stairboard creaking under my feet.'\n\nVersion 2: 'Ravi crept down the stairs, every stairboard creaking under his feet.'",
    },
  ),
  mcq(
    "mll2-u1-narrative-voice-q9",
    "challenge",
    "A narrator says: 'I was the only one who really tried to help.' What should a careful reader question?",
    [
      "Whether the narrator is being unfair or biased",
      "Whether the story has enough dialogue",
      "Whether the setting is realistic",
      "Whether the ending rhymes",
    ],
    0,
    principle(
      "technique",
      "Narrator bias",
      "First-person claims can reveal the narrator's limited or self-serving view.",
    ),
    "Criterion A (Analysing): 'the only one' is an absolute, self-centred claim — question the narrator's fairness — (a).",
    "**(a)** Whether the narrator is being unfair or biased",
  ),
  open(
    "mll2-u1-narrative-voice-q10",
    "challenge",
    3,
    "This is a first-person narrative. Explain two effects of using 'I' in this attic scene.",
    principle(
      "technique",
      "First-person effect",
      "First person creates intimacy, limited knowledge and a personal bias.",
    ),
    [
      {
        reasoning:
          "Criterion A (Analysing): 'I' makes the discovery feel immediate and personal — the reader shares the narrator's shock.",
        evidence: "I found the box under the floorboards",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): the narrator can only report what they notice — 'it smelled of dust and old paper' — limiting our knowledge.",
        evidence: "it smelled of dust and old paper",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): 'I had never told anyone' makes the scene feel like a confession, increasing trust and tension.",
        evidence: "I had never told anyone",
        marks: 1,
        markCode: "A",
      },
    ],
    "First person creates intimacy and limited knowledge; the confession-like tone makes the discovery feel secret and significant.",
    {
      title: "The Attic",
      author: "Written for Akademik Space",
      text: "I found the box under the floorboards while I was looking for my old kite. It smelled of dust and old paper. I had never told anyone about the letters inside.",
    },
  ),
  mcq(
    "mll2-u1-narrative-voice-q11",
    "foundation",
    "Which opening is written in the third person?",
    [
      "'I never expected the letter to arrive.'",
      "'Maya never expected the letter to arrive.'",
      "'We never expected the letter to arrive.'",
      "'You never expected the letter to arrive.'",
    ],
    1,
    principle(
      "definition",
      "Third person",
      "Third-person narration uses names or 'he/she/they' rather than 'I'.",
    ),
    "Criterion A (Analysing): 'Maya never expected' uses a name and outside narration — (b).",
    "**(b)** 'Maya never expected the letter to arrive.'",
  ),
  numeric(
    "mll2-u1-narrative-voice-q12",
    "core",
    "How many lines in this extract are narrated in the first person?",
    1,
    principle(
      "technique",
      "Perspective markers",
      "Pronouns reveal whether the narrator is inside or outside the story.",
    ),
    "Criterion A (Analysing): only the first line uses 'I'; 'she' and 'they' are third person — 1 line.",
    "1",
    {
      title: "Three Lines",
      author: "Written for Akademik Space",
      text: "I ran through the rain.\n\nShe watched from the doorway.\n\nThey waited by the gate.",
    },
  ),
  open(
    "mll2-u1-narrative-voice-q13",
    "challenge",
    3,
    "Rewrite this first-person sentence in third person and explain how the distance changes.",
    principle(
      "technique",
      "Perspective shift",
      "Changing 'I' to 'she/he/they' moves the reader from inside to outside the experience.",
    ),
    [
      {
        reasoning:
          "Criterion C (Producing text): a third-person rewrite, e.g. 'She had lied to protect him, but she knew it was wrong.'",
        marks: 1,
        markCode: "C",
      },
      {
        reasoning:
          "Criterion A (Analysing): first person makes the confession direct and guilty; third person makes it more observed and less intimate.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): third person can describe her expression or actions without claiming her exact thoughts.",
        marks: 1,
        markCode: "A",
      },
    ],
    "e.g. 'She had lied to protect him, but she knew it was wrong.' — more distant and less confessional than 'I lied...'.",
    {
      title: "The Confession",
      author: "Written for Akademik Space",
      text: "I lied to protect him. I knew it was wrong, but I could not tell him the truth.",
    },
  ),
  mcq(
    "mll2-u1-narrative-voice-q14",
    "foundation",
    "Which sentence is narrated by someone outside the story?",
    [
      "'I waited by the window all night.'",
      "'He waited by the window all night.'",
      "'We waited by the window all night.'",
      "'My waiting by the window lasted all night.'",
    ],
    1,
    principle(
      "definition",
      "Third person",
      "Names and 'he/she/they' signal an outside narrator.",
    ),
    "Criterion A (Analysing): 'He waited' uses third-person narration — (b).",
    "**(b)** 'He waited by the window all night.'",
  ),
  numeric(
    "mll2-u1-narrative-voice-q15",
    "core",
    "How many first-person pronouns appear in this opening?",
    2,
    principle(
      "technique",
      "First-person markers",
      "First-person pronouns show the narrator is inside the story.",
    ),
    "Criterion A (Analysing): 'I' appears in 'I was terrified' and 'or so I thought' — 2 first-person pronouns.",
    "2",
    {
      title: "The Empty House",
      author: "Written for Akademik Space",
      text: "I was terrified. The house was empty, or so I thought — but something moved in the dark hallway.",
    },
  ),
  open(
    "mll2-u1-narrative-voice-q16",
    "challenge",
    5,
    "Read these two versions of the same moment.",
    principle(
      "technique",
      "Perspective comparison",
      "Voice changes distance, knowledge and emotional involvement.",
    ),
    [
      {
        part: "a",
        reasoning:
          "Criterion A (Analysing): Version A is first person ('I heard'); Version B is third person ('Nina heard').",
        marks: 1,
        markCode: "A",
      },
      {
        part: "b",
        reasoning:
          "Criterion A (Analysing): first person makes the sound feel urgent and personal; third person describes Nina from outside.",
        marks: 1,
        markCode: "A",
      },
      {
        part: "b",
        reasoning:
          "Criterion A (Analysing): Version A limits us to the narrator's fear; Version B could add wider context.",
        marks: 1,
        markCode: "A",
      },
      {
        part: "c",
        reasoning:
          "Criterion C (Producing text): a third-person rewrite, e.g. 'Nina heard the floorboard creak and froze.'",
        marks: 1,
        markCode: "C",
      },
      {
        part: "c",
        reasoning:
          "Criterion A (Analysing): the rewrite distances the reader but can describe Nina's actions objectively.",
        marks: 1,
        markCode: "A",
      },
    ],
    "(a) A = first person; B = third person. (b) A is intimate/limited; B is distant/flexible. (c) e.g. 'Nina heard the floorboard creak and froze.'",
    {
      title: "The Sound",
      author: "Written for Akademik Space",
      text: "Version A: 'I heard the floorboard creak and froze.'\n\nVersion B: 'Nina heard the floorboard creak and froze.'",
    },
    [
      {
        label: "a",
        prompt: "Identify the perspective of each version.",
        marks: 1,
      },
      {
        label: "b",
        prompt: "Explain two effects of the different voices.",
        marks: 2,
      },
      {
        label: "c",
        prompt: "Rewrite Version A in third person and explain the change.",
        marks: 2,
      },
    ],
  ),
];

export const characterChangeQuestions: Question[] = [
  mcq(
    "mll2-u1-character-change-q5",
    "foundation",
    "A character starts as selfish and ends by sharing everything. This character is...",
    ["Static", "Dynamic", "A narrator", "A setting"],
    1,
    principle(
      "definition",
      "Dynamic character",
      "A dynamic character changes across the story.",
    ),
    "Criterion A (Analysing): the character changes from selfish to generous — dynamic — (b).",
    "**(b)** Dynamic",
  ),
  numeric(
    "mll2-u1-character-change-q6",
    "foundation",
    "How many pieces of evidence are quoted to show the character's change?",
    2,
    principle(
      "technique",
      "Evidence for change",
      "Change needs evidence from the beginning and end of the story.",
    ),
    "Criterion A (Analysing): 'refused to speak' and 'greeted everyone' are two pieces of evidence — 2.",
    "2",
    {
      title: "The New Girl",
      author: "Written for Akademik Space",
      text: "At first, Lena refused to speak to anyone. By the end, she greeted everyone at the school gate.",
    },
  ),
  mcq(
    "mll2-u1-character-change-q7",
    "core",
    "What is 'motivation' in a story?",
    [
      "The weather at the end",
      "The reason a character acts as they do",
      "The title of the chapter",
      "The number of characters",
    ],
    1,
    principle(
      "definition",
      "Motivation",
      "Motivation is the want or reason behind a character's actions.",
    ),
    "Criterion A (Analysing): motivation explains why a character does something — (b).",
    "**(b)** The reason a character acts as they do",
  ),
  open(
    "mll2-u1-character-change-q8",
    "core",
    2,
    "Describe how this character changes and give evidence for both stages.",
    principle(
      "technique",
      "Character arc",
      "Compare beginning and ending actions to show change.",
    ),
    [
      {
        reasoning:
          "Criterion A (Analysing): at the start Dan is careless — 'forgot his lines'; by the end he is prepared — 'knew every word'.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): the change is from nervous and unprepared to confident and ready.",
        marks: 1,
        markCode: "A",
      },
    ],
    "Dan changes from careless and nervous to prepared and confident — shown by forgetting his lines at first and knowing every word at the end.",
    {
      title: "The Play",
      author: "Written for Akademik Space",
      text: "On opening night, Dan forgot his lines and hid behind the curtain. On the final night, he knew every word and smiled at the audience.",
    },
  ),
  mcq(
    "mll2-u1-character-change-q9",
    "challenge",
    "A character gives away her only prize to a stranger. What does this action most likely show?",
    [
      "That she is dishonest",
      "That she values kindness over personal gain",
      "That she dislikes prizes",
      "That she is careless",
    ],
    1,
    principle(
      "technique",
      "Motivation and action",
      "Actions reveal values and motivation.",
    ),
    "Criterion A (Analysing): giving away the only prize shows generosity and selflessness — (b).",
    "**(b)** That she values kindness over personal gain",
  ),
  open(
    "mll2-u1-character-change-q10",
    "challenge",
    3,
    "Explain how the ending changes what we think about the narrator's earlier behaviour.",
    principle(
      "technique",
      "Reframing character",
      "Later revelations can change the meaning of earlier actions.",
    ),
    [
      {
        reasoning:
          "Criterion A (Analysing): early on, 'I pushed them away' looks cruel or cold.",
        evidence: "I pushed them away",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): the ending reveals 'I was afraid they would leave like the others did' — the cruelty was fear.",
        evidence: "I was afraid they would leave",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): the reader reinterprets the earlier rejection as self-protection rather than unkindness.",
        marks: 1,
        markCode: "A",
      },
    ],
    "The ending reveals the narrator pushed people away because of fear of loss — earlier coldness is reframed as vulnerability.",
    {
      title: "The Lock",
      author: "Written for Akademik Space",
      text: "I pushed them away before they could leave. I was afraid they would leave like the others did. Only years later did I understand that my lock had kept everyone out — including me.",
    },
  ),
  mcq(
    "mll2-u1-character-change-q11",
    "foundation",
    "Which sentence best shows a character changing?",
    [
      "She always hated vegetables.",
      "At first she refused to try the soup; by the end she asked for seconds.",
      "He was tall and had brown hair.",
      "The story was set in a forest.",
    ],
    1,
    principle(
      "technique",
      "Character change",
      "Change is shown by contrasting behaviour at different points.",
    ),
    "Criterion A (Analysing): 'refused' then 'asked for seconds' shows change — (b).",
    "**(b)** At first she refused to try the soup; by the end she asked for seconds.",
  ),
  numeric(
    "mll2-u1-character-change-q12",
    "core",
    "How many stages of the character's development are clearly shown in this extract?",
    3,
    principle(
      "technique",
      "Tracking change",
      "Stages can include start, turning point and end.",
    ),
    "Criterion A (Analysing): afraid → tries → succeeds = three stages — 3.",
    "3",
    {
      title: "The High Dive",
      author: "Written for Akademik Space",
      text: "Mia was afraid of the high dive. She climbed the ladder once, shook, and climbed back down. The next week she stood at the edge — then jumped.",
    },
  ),
  open(
    "mll2-u1-character-change-q13",
    "challenge",
    3,
    "Is this character static or dynamic? Explain your answer using evidence.",
    principle(
      "technique",
      "Static vs dynamic",
      "Static characters remain unchanged; dynamic characters grow or change.",
    ),
    [
      {
        reasoning:
          "Criterion A (Analysing): the character is dynamic — he begins angry and ends apologizing.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): evidence of start — 'He slammed the door and refused to speak'.",
        evidence: "He slammed the door",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): evidence of end — 'He returned with an apology and a repaired chair'.",
        evidence: "He returned with an apology",
        marks: 1,
        markCode: "A",
      },
    ],
    "Dynamic — he changes from angry and refusing to sorry and repairing what he broke.",
    {
      title: "The Argument",
      author: "Written for Akademik Space",
      text: "He slammed the door and refused to speak to his brother. Two days later, he returned with an apology and a repaired chair.",
    },
  ),
  mcq(
    "mll2-u1-character-change-q14",
    "foundation",
    "What should you compare to see if a character has changed?",
    [
      "The weather in two scenes",
      "The character's actions or feelings at the beginning and end",
      "The book's page numbers",
      "The names of minor characters",
    ],
    1,
    principle(
      "skill",
      "Tracking character change",
      "Compare behaviour and feelings at different story stages.",
    ),
    "Criterion A (Analysing): compare beginning and ending behaviour or feelings — (b).",
    "**(b)** The character's actions or feelings at the beginning and end",
  ),
  mcq(
    "mll2-u1-character-change-q15",
    "core",
    "What does Nadia's action show?",
    [
      "She remains selfish",
      "She values kindness over keeping everything for herself",
      "She dislikes old men",
      "She wants attention",
    ],
    1,
    principle(
      "technique",
      "Motivation and change",
      "Characters act from wants; changed actions reveal growth.",
    ),
    "Criterion A (Analysing): giving her seat shows kindness and a move from selfishness to generosity — (b).",
    "**(b)** She values kindness over keeping everything for herself",
    {
      title: "The Bus",
      author: "Written for Akademik Space",
      text: "Nadia had always kept the best for herself. That day, when an old man boarded, she gave him her seat without being asked.",
    },
  ),
  open(
    "mll2-u1-character-change-q16",
    "challenge",
    5,
    "Read this story extract.",
    principle(
      "technique",
      "Character arc",
      "Change requires a cause, actions and evidence across the story.",
    ),
    [
      {
        part: "a",
        reasoning:
          "Criterion A (Analysing): at the start Ben is shy — 'he hid his project at the back of the room'.",
        marks: 1,
        markCode: "A",
      },
      {
        part: "b",
        reasoning:
          "Criterion A (Analysing): the cause is encouragement — 'His teacher asked the class to look at his bridge'.",
        marks: 1,
        markCode: "A",
      },
      {
        part: "b",
        reasoning:
          "Criterion A (Analysing): by the end he is proud — 'he showed everyone how it worked'.",
        evidence: "he showed everyone how it worked",
        marks: 1,
        markCode: "A",
      },
      {
        part: "c",
        reasoning:
          "Criterion C (Producing text): a concluding sentence showing lasting change, e.g. 'Ben never hid his work again.'",
        marks: 1,
        markCode: "C",
      },
      {
        part: "c",
        reasoning:
          "Criterion A (Analysing): explains that confidence grew through recognition and sharing.",
        marks: 1,
        markCode: "A",
      },
    ],
    "(a) Ben starts shy and hides his work. (b) His teacher's recognition causes confidence; he ends by showing everyone. (c) e.g. 'Ben never hid his work again.'",
    {
      title: "The Bridge",
      author: "Written for Akademik Space",
      text: "Ben hid his model bridge at the back of the room. His teacher asked the class to look at it. That afternoon, he showed everyone how it worked — and he never hid his work again.",
    },
    [
      { label: "a", prompt: "Describe Ben at the start.", marks: 1 },
      {
        label: "b",
        prompt: "What causes the change and what evidence shows the new Ben?",
        marks: 2,
      },
      {
        label: "c",
        prompt: "Write one sentence that shows the change is lasting.",
        marks: 2,
      },
    ],
  ),
];

export const themeQuestions: Question[] = [
  mcq(
    "mll2-u1-theme-q5",
    "foundation",
    "Which is a theme rather than a plot event?",
    [
      "A girl finds a lost dog",
      "Courage means doing the right thing even when afraid",
      "The story happens at school",
      "Two brothers argue",
    ],
    1,
    principle(
      "definition",
      "Theme",
      "Theme is the big idea or lesson; plot is what happens.",
    ),
    "Criterion A (Analysing): 'courage means...' is an idea/message — theme — (b).",
    "**(b)** Courage means doing the right thing even when afraid",
  ),
  numeric(
    "mll2-u1-theme-q6",
    "foundation",
    "How many universal themes are suggested in this passage?",
    2,
    principle(
      "technique",
      "Universal themes",
      "Themes like kindness, courage and friendship apply across stories.",
    ),
    "Criterion A (Analysing): the passage suggests kindness and friendship — 2 clear themes.",
    "2",
    {
      title: "The Shared Umbrella",
      author: "Written for Akademik Space",
      text: "When the rain began, Mara shared her umbrella with a stranger. They talked all the way home, and by the corner they were already planning to meet again.",
    },
  ),
  mcq(
    "mll2-u1-theme-q7",
    "core",
    "A story ends with a character learning that honesty builds trust. What is the likely theme?",
    [
      "Honesty matters",
      "Winning matters",
      "School is difficult",
      "Rain is dangerous",
    ],
    0,
    principle(
      "technique",
      "Theme from learning",
      "What a character learns often reveals the theme.",
    ),
    "Criterion A (Analysing): the lesson is that honesty builds trust — theme is honesty — (a).",
    "**(a)** Honesty matters",
  ),
  open(
    "mll2-u1-theme-q8",
    "core",
    2,
    "Identify the theme and explain how the empty chair supports it.",
    principle(
      "technique",
      "Symbol and theme",
      "Objects can symbolize emotions and support the theme.",
    ),
    [
      {
        reasoning:
          "Criterion A (Analysing): theme — grief and continuing love for someone lost.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): the chair is kept as a reminder — it symbolizes the absent person who is still loved.",
        evidence: "She still set a plate for him",
        marks: 1,
        markCode: "A",
      },
    ],
    "Theme: grief and enduring love. The empty chair/plate symbolizes the person still remembered and loved.",
    {
      title: "The Empty Chair",
      author: "Written for Akademik Space",
      text: "Every Sunday, Gran set a plate at the table for her son. The chair stayed empty, but she still set it — she said a table should never forget anyone.",
    },
  ),
  mcq(
    "mll2-u1-theme-q9",
    "challenge",
    "Two readers say the same story is about 'forgiveness' and 'second chances'. What best explains this?",
    [
      "One reader has not read the story",
      "Themes can be interpreted from different evidence",
      "Themes are always wrong",
      "The story has no theme",
    ],
    1,
    principle(
      "principle",
      "Interpretation",
      "A story can support related themes; evidence decides which fits best.",
    ),
    "Criterion A (Analysing): both readings focus on repair after wrongdoing — different emphasis, both plausible — (b).",
    "**(b)** Themes can be interpreted from different evidence",
  ),
  open(
    "mll2-u1-theme-q10",
    "challenge",
    3,
    "What is the theme of this story, and how do two events develop it?",
    principle(
      "technique",
      "Theme through events",
      "Themes emerge from what characters learn through events.",
    ),
    [
      {
        reasoning:
          "Criterion A (Analysing): theme — courage can be quiet and everyday, not only dramatic.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): the first event — 'he almost turned back' — shows fear; the second — 'he kept walking' — shows quiet courage.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): together they prove the theme through action rather than stating it.",
        marks: 1,
        markCode: "A",
      },
    ],
    "Theme: everyday courage. The boy's fear and decision to keep walking show courage is quiet persistence.",
    {
      title: "The Long Walk",
      author: "Written for Akademik Space",
      text: "The path to the clinic was long and uphill. Eli almost turned back twice, but each time he looked at the photo in his pocket and kept walking.",
    },
  ),
  mcq(
    "mll2-u1-theme-q11",
    "foundation",
    "Which question best helps you find a story's theme?",
    [
      "What time does the story happen?",
      "What did the main character learn or value?",
      "How many pages are there?",
      "What is the author's favourite colour?",
    ],
    1,
    principle(
      "skill",
      "Finding theme",
      "Theme is found by asking what the story teaches or values.",
    ),
    "Criterion A (Analysing): learning/values reveal the theme — (b).",
    "**(b)** What did the main character learn or value?",
  ),
  numeric(
    "mll2-u1-theme-q12",
    "core",
    "How many distinct events in this passage help develop the theme of sharing?",
    2,
    principle(
      "technique",
      "Theme development",
      "Multiple events can reinforce one theme.",
    ),
    "Criterion A (Analysing): sharing food and offering the last seat are two events developing sharing — 2.",
    "2",
    {
      title: "The Picnic",
      author: "Written for Akademik Space",
      text: "Ari shared her sandwiches with the new student. Later, when only one seat remained on the bus, she offered it to him too.",
    },
  ),
  open(
    "mll2-u1-theme-q13",
    "challenge",
    3,
    "Explain how the broken clock in this story might symbolize the theme.",
    principle(
      "technique",
      "Symbol and theme",
      "Objects can carry thematic meaning.",
    ),
    [
      {
        reasoning:
          "Criterion A (Analysing): the clock stopped at the moment of goodbye — it symbolizes frozen time and unresolved loss.",
        evidence: "the clock stopped at 4:15",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): the theme might be that some losses cannot be repaired, only carried.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): the clock's frozen hands mirror the narrator's inability to move past the moment.",
        marks: 1,
        markCode: "A",
      },
    ],
    "The stopped clock symbolizes frozen time and unresolved grief; it supports a theme of carrying loss rather than fixing it.",
    {
      title: "The Clock",
      author: "Written for Akademik Space",
      text: "After Dad left, the hallway clock stopped at 4:15. Nobody fixed it. Every morning, Mum walked past it and paused — as if time itself was waiting for him to return.",
    },
  ),
  mcq(
    "mll2-u1-theme-q14",
    "foundation",
    "A story is about a boy who shares his lunch with a hungry stranger. Which is the theme?",
    [
      "Lunch is important",
      "Kindness can connect strangers",
      "Strangers are dangerous",
      "Boys should eat quickly",
    ],
    1,
    principle(
      "technique",
      "Theme from events",
      "The event shows kindness creating connection.",
    ),
    "Criterion A (Analysing): sharing lunch leads to connection — theme is kindness — (b).",
    "**(b)** Kindness can connect strangers",
  ),
  numeric(
    "mll2-u1-theme-q15",
    "core",
    "How many weeks did the seedling stay tiny before it filled the pot?",
    3,
    principle(
      "technique",
      "Evidence in text",
      "Specific details support interpretation.",
    ),
    "Criterion A (Analysing): the text says 'For three weeks it stayed tiny' — 3 weeks.",
    "3",
    {
      title: "The Seedling",
      author: "Written for Akademik Space",
      text: "Nia watered the seedling every day, though nothing seemed to happen. For three weeks it stayed tiny — then suddenly it filled the whole pot.",
    },
  ),
  open(
    "mll2-u1-theme-q16",
    "challenge",
    5,
    "Read this story.",
    principle(
      "technique",
      "Theme analysis",
      "Theme is supported by plot, character change and symbols.",
    ),
    [
      {
        part: "a",
        reasoning:
          "Criterion A (Analysing): theme — honesty is hard but necessary for trust.",
        marks: 1,
        markCode: "A",
      },
      {
        part: "b",
        reasoning:
          "Criterion A (Analysing): the lie — 'I didn't take it' — creates the problem; the truth — 'I took it and I'm sorry' — resolves it.",
        marks: 1,
        markCode: "A",
      },
      {
        part: "c",
        reasoning:
          "Criterion A (Analysing): the broken toy symbolizes the broken trust; mending it symbolizes repairing the relationship.",
        evidence: "she mended the toy with glue and patience",
        marks: 1,
        markCode: "A",
      },
      {
        part: "d",
        reasoning:
          "Criterion A (Analysing): the story shows honesty through action, not just saying 'honesty is best'.",
        marks: 1,
        markCode: "A",
      },
      {
        part: "d",
        reasoning:
          "Criterion A (Analysing): admission and repair are more powerful than a stated moral.",
        marks: 1,
        markCode: "A",
      },
    ],
    "(a) Honesty builds trust. (b) The lie creates conflict; the truth repairs it. (c) Broken/mended toy = broken/repaired trust. (d) Action proves theme better than statement.",
    {
      title: "The Broken Toy",
      author: "Written for Akademik Space",
      text: "When the vase broke, Tom said 'I didn't take it' — but he had. His sister found the pieces anyway. That night he admitted it and mended the toy he had broken with glue and patience.",
    },
    [
      { label: "a", prompt: "State the theme in one sentence.", marks: 1 },
      {
        label: "b",
        prompt: "How do the lie and the admission develop the theme?",
        marks: 1,
      },
      {
        label: "c",
        prompt: "Explain how the broken toy works as a symbol.",
        marks: 1,
      },
      {
        label: "d",
        prompt: "Explain why showing the theme through action is effective.",
        marks: 2,
      },
    ],
  ),
];

export const themeVsPlotQuestions: Question[] = [
  mcq(
    "mll2-u1-theme-vs-plot-q5",
    "foundation",
    "Which is a theme?",
    [
      "The boy climbs the tree",
      "Greed can destroy friendship",
      "The story is set in winter",
      "A dog barks at night",
    ],
    1,
    principle(
      "definition",
      "Theme",
      "Theme is the idea/message; plot is the events.",
    ),
    "Criterion A (Analysing): 'greed can destroy friendship' is an idea — theme — (b).",
    "**(b)** Greed can destroy friendship",
  ),
  numeric(
    "mll2-u1-theme-vs-plot-q6",
    "foundation",
    "How many plot events are listed in this summary?",
    3,
    principle(
      "definition",
      "Plot",
      "Plot is the sequence of events in a story.",
    ),
    "Criterion A (Analysing): loses key → searches → finds it = 3 events — 3.",
    "3",
    {
      title: "The Lost Key",
      author: "Written for Akademik Space",
      text: "Jae lost his house key, searched the whole garden, and finally found it inside the bird feeder.",
    },
  ),
  mcq(
    "mll2-u1-theme-vs-plot-q7",
    "core",
    "A story's plot is that a girl plants a tree. Which could be its theme?",
    [
      "Trees need water",
      "Small acts of care can grow into something lasting",
      "Gardens are boring",
      "Girls like trees",
    ],
    1,
    principle(
      "technique",
      "Plot vs theme",
      "The same plot can carry different themes.",
    ),
    "Criterion A (Analysing): planting a tree can mean patience, care or legacy — theme — (b).",
    "**(b)** Small acts of care can grow into something lasting",
  ),
  open(
    "mll2-u1-theme-vs-plot-q8",
    "core",
    2,
    "Write the plot and theme of this story in one sentence each.",
    principle(
      "technique",
      "Plot vs theme",
      "Plot = what happens; theme = what it means.",
    ),
    [
      {
        reasoning:
          "Criterion A (Analysing): plot — a boy gives his lunch to a stranger and they become friends.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): theme — kindness can turn strangers into friends.",
        marks: 1,
        markCode: "A",
      },
    ],
    "Plot: the boy shares lunch and befriends a stranger. Theme: kindness creates connection.",
    {
      title: "The Lunch",
      author: "Written for Akademik Space",
      text: "Omar had a sandwich and no one to share it with. A new student sat alone at the next table. He offered half — and by the end of lunch they were already planning to meet again.",
    },
  ),
  mcq(
    "mll2-u1-theme-vs-plot-q9",
    "challenge",
    "The same plot — a man plants a tree — could have which two different themes?",
    [
      "Only one theme is ever correct",
      "Nature wins and small efforts change places",
      "Trees are plants",
      "Planting is easy",
    ],
    1,
    principle(
      "principle",
      "Multiple interpretations",
      "Plot is fixed; theme depends on emphasis and interpretation.",
    ),
    "Criterion A (Analysing): 'nature wins' and 'small efforts change places' are different thematic readings — (b).",
    "**(b)** Nature wins and small efforts change places",
  ),
  open(
    "mll2-u1-theme-vs-plot-q10",
    "challenge",
    3,
    "Explain how one plot event can support two different themes.",
    principle(
      "principle",
      "Interpretation",
      "Evidence can be read differently depending on emphasis.",
    ),
    [
      {
        reasoning:
          "Criterion A (Analysing): a character forgiving an enemy could support 'forgiveness heals' or 'weakness invites betrayal'.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): the event is the same; the theme depends on what the reader focuses on — the act or its consequences.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): good analysis acknowledges ambiguity but chooses the best-supported reading.",
        marks: 1,
        markCode: "A",
      },
    ],
    "One event can be read through different lenses — e.g. forgiveness as healing or as risky — and the strongest theme is the one best supported by all the evidence.",
  ),
  mcq(
    "mll2-u1-theme-vs-plot-q11",
    "foundation",
    "Which is plot rather than theme?",
    [
      "Friendship matters more than winning",
      "The team loses the final and the captain comforts them",
      "Courage is valuable",
      "Life is unfair",
    ],
    1,
    principle("definition", "Plot", "Plot is the actual sequence of events."),
    "Criterion A (Analysing): 'the team loses... comforts them' is events — plot — (b).",
    "**(b)** The team loses the final and the captain comforts them",
  ),
  numeric(
    "mll2-u1-theme-vs-plot-q12",
    "core",
    "How many separate ideas are stated as themes in this list?",
    3,
    principle(
      "technique",
      "Identifying themes",
      "Theme statements are ideas/messages, not events.",
    ),
    "Criterion A (Analysing): honesty, courage and belonging are three theme ideas — 3.",
    "3",
    {
      title: "Theme List",
      author: "Written for Akademik Space",
      text: "Honesty matters.\n\nCourage means facing fear.\n\nEveryone needs to belong.",
    },
  ),
  open(
    "mll2-u1-theme-vs-plot-q13",
    "challenge",
    3,
    "A student says the theme of a story about a fire is 'fire is dangerous'. Explain why this is weak and give a stronger theme.",
    principle(
      "technique",
      "Strong theme",
      "A strong theme says something meaningful about people or life, not just a fact.",
    ),
    [
      {
        reasoning:
          "Criterion A (Analysing): 'fire is dangerous' is obvious and literal — it is not really a theme.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): a stronger theme might be 'courage in crisis' or 'community helps people survive'.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): the stronger theme interprets what the fire reveals about people, not just what fire does.",
        marks: 1,
        markCode: "A",
      },
    ],
    "'Fire is dangerous' is a fact, not a theme. A stronger theme is 'people pull together in a crisis' — it says something about human behaviour.",
  ),
  mcq(
    "mll2-u1-theme-vs-plot-q14",
    "foundation",
    "Which sentence states a plot?",
    [
      "Greed leads to ruin",
      "The merchant loses his gold and blames his servant",
      "Honesty is the best policy",
      "Love conquers all",
    ],
    1,
    principle("definition", "Plot", "Plot is the sequence of events."),
    "Criterion A (Analysing): 'loses his gold and blames his servant' is events — plot — (b).",
    "**(b)** The merchant loses his gold and blames his servant",
  ),
  mcq(
    "mll2-u1-theme-vs-plot-q15",
    "core",
    "Which theme is best supported by this story?",
    [
      "Whales are large animals",
      "Small acts of care can save a life",
      "Boats are useful",
      "The sea is dangerous",
    ],
    1,
    principle(
      "technique",
      "Plot vs theme",
      "One plot can support themes about human action.",
    ),
    "Criterion A (Analysing): Lin's hours of effort show that small acts can save a life — (b).",
    "**(b)** Small acts of care can save a life",
    {
      title: "The Whale",
      author: "Written for Akademik Space",
      text: "The whale was stuck in the shallow cove, too weak to swim. Lin dragged it back to deeper water all afternoon, calling for help until a boat arrived.",
    },
  ),
  open(
    "mll2-u1-theme-vs-plot-q16",
    "challenge",
    5,
    "Read this story.",
    principle(
      "technique",
      "Plot and theme analysis",
      "Distinguish events from meaning and support each claim with evidence.",
    ),
    [
      {
        part: "a",
        reasoning:
          "Criterion A (Analysing): plot — a boy hides a broken vase and finally confesses.",
        marks: 1,
        markCode: "A",
      },
      {
        part: "b",
        reasoning:
          "Criterion A (Analysing): theme — honesty is difficult but frees us.",
        marks: 1,
        markCode: "A",
      },
      {
        part: "c",
        reasoning:
          "Criterion A (Analysing): evidence — 'he couldn't sleep', 'he finally told the truth'.",
        marks: 1,
        markCode: "A",
      },
      {
        part: "d",
        reasoning:
          "Criterion A (Analysing): a second possible theme — 'guilt weighs more than punishment'.",
        marks: 1,
        markCode: "A",
      },
      {
        part: "d",
        reasoning:
          "Criterion A (Analysing): both themes fit because the story emphasizes inner guilt and relief after confession.",
        marks: 1,
        markCode: "A",
      },
    ],
    "(a) Boy hides broken vase then confesses. (b) Honesty frees us. (c) Couldn't sleep / told truth. (d) Guilt weighs more than punishment — also supported.",
    {
      title: "The Vase",
      author: "Written for Akademik Space",
      text: "Ravi knocked over the vase and hid the pieces. He couldn't sleep. The next morning he finally told the truth — and though Mum was cross, the weight lifted from his chest.",
    },
    [
      { label: "a", prompt: "State the plot in one sentence.", marks: 1 },
      { label: "b", prompt: "State the main theme.", marks: 1 },
      {
        label: "c",
        prompt: "Give one piece of evidence for the theme.",
        marks: 1,
      },
      {
        label: "d",
        prompt: "Suggest a second theme and explain why it fits.",
        marks: 2,
      },
    ],
  ),
];

export const opinionEvidenceQuestions: Question[] = [
  mcq(
    "mll2-u1-opinion-evidence-q5",
    "foundation",
    "In PEA, what does 'E' stand for?",
    ["Ending", "Evidence", "Example", "Explanation only"],
    1,
    principle(
      "convention",
      "PEA structure",
      "Point + Evidence + Analysis builds a supported response.",
    ),
    "Criterion A (Analysing): E = Evidence — quotation or detail from the text — (b).",
    "**(b)** Evidence",
  ),
  numeric(
    "mll2-u1-opinion-evidence-q6",
    "foundation",
    "How many quotations does the student use to support their opinion?",
    2,
    principle(
      "technique",
      "Evidence selection",
      "A strong response uses short, relevant quotations.",
    ),
    "Criterion A (Analysing): 'cold rain' and 'warm lamp' are two quotations — 2.",
    "2",
    {
      title: "Student Response",
      author: "Written for Akademik Space",
      text: "I think the scene feels lonely because the text says 'cold rain' and contrasts it with 'warm lamp'.",
    },
  ),
  mcq(
    "mll2-u1-opinion-evidence-q7",
    "core",
    "Which is the strongest evidence for the opinion 'the character is nervous'?",
    [
      "The character is described as tall",
      "'Her hands shook as she reached for the door'",
      "The story happens at night",
      "The character has a dog",
    ],
    1,
    principle(
      "technique",
      "Relevant evidence",
      "Evidence must directly show the trait or idea being claimed.",
    ),
    "Criterion A (Analysing): shaking hands directly show nervousness — (b).",
    "**(b)** 'Her hands shook as she reached for the door'",
    undefined,
    "A",
  ),
  open(
    "mll2-u1-opinion-evidence-q8",
    "core",
    2,
    "Give an opinion about this character and support it with a quotation.",
    principle(
      "technique",
      "PEA response",
      "Point + quotation + brief explanation.",
    ),
    [
      {
        reasoning:
          "Criterion A (Analysing): opinion — Tom is patient and gentle.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): evidence — he 'waited until the bird was calm' before touching it.",
        evidence: "waited until the bird was calm",
        marks: 1,
        markCode: "A",
      },
    ],
    "Tom is patient — he 'waited until the bird was calm' before touching it.",
    {
      title: "The Bird",
      author: "Written for Akademik Space",
      text: "The bird flapped wildly in the net. Tom waited until it was calm, then lifted it gently into a box lined with soft cloth.",
    },
  ),
  mcq(
    "mll2-u1-opinion-evidence-q9",
    "challenge",
    "A student writes: 'The ending is bad because I didn't like it.' Why is this weak?",
    [
      "It is too long",
      "It gives a personal reaction but no textual evidence",
      "It uses too many quotations",
      "It is written in the past tense",
    ],
    1,
    principle(
      "technique",
      "Fair judgement",
      "Opinions need evidence from the text, not just personal taste.",
    ),
    "Criterion A (Analysing): 'I didn't like it' is a reaction without evidence — weak — (b).",
    "**(b)** It gives a personal reaction but no textual evidence",
  ),
  open(
    "mll2-u1-opinion-evidence-q10",
    "challenge",
    3,
    "Improve this response: 'I think the character is sad.'",
    principle(
      "technique",
      "Evidence-based response",
      "A strong response adds quotation and explanation.",
    ),
    [
      {
        reasoning:
          "Criterion A (Analysing): the original opinion is vague — 'sad' needs specific evidence.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): add a quotation — e.g. 'she stared at the empty chair' or 'he couldn't meet her eyes'.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): explain — the empty chair shows absence and grief.",
        marks: 1,
        markCode: "A",
      },
    ],
    "e.g. 'The character is grieving — she 'stared at the empty chair' for a long time, which shows she misses someone.'",
    {
      title: "The Empty Chair",
      author: "Written for Akademik Space",
      text: "Mara sat at the kitchen table. Across from her, the chair was empty. She stared at it for a long time, then slowly folded the napkin she had set out.",
    },
  ),
  mcq(
    "mll2-u1-opinion-evidence-q11",
    "foundation",
    "What should a quotation be in a text response?",
    [
      "Your own summary",
      "The exact words from the text, in quotation marks",
      "A guess about what happened",
      "A spelling correction",
    ],
    1,
    principle(
      "convention",
      "Quotation",
      "Quotations copy exact words and use quotation marks.",
    ),
    "Criterion D (Using language): exact words in quotation marks — (b).",
    "**(b)** The exact words from the text, in quotation marks",
    undefined,
    "D",
  ),
  numeric(
    "mll2-u1-opinion-evidence-q12",
    "core",
    "How many parts does a full PEA response contain?",
    3,
    principle(
      "convention",
      "PEA structure",
      "Point, Evidence and Analysis are three parts.",
    ),
    "Criterion A (Analysing): Point + Evidence + Analysis = 3 parts — 3.",
    "3",
  ),
  open(
    "mll2-u1-opinion-evidence-q13",
    "challenge",
    3,
    "Two students respond differently to the same ending. Explain why both can be valid if they use evidence.",
    principle(
      "principle",
      "Subjective response",
      "Different interpretations are valid when supported by evidence.",
    ),
    [
      {
        reasoning:
          "Criterion A (Analysing): one student may focus on 'she smiled' to argue hope; another on 'the door stayed closed' to argue uncertainty.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): both use evidence from the same ending but select different details.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): the best response acknowledges ambiguity while defending its reading.",
        marks: 1,
        markCode: "A",
      },
    ],
    "Both can be valid — one emphasises 'she smiled' (hope), the other 'the door stayed closed' (uncertainty); each is supported by evidence.",
    {
      title: "The Ending",
      author: "Written for Akademik Space",
      text: "She smiled at the empty street. Then she turned, opened the door, and stepped back inside. The door stayed closed behind her.",
    },
  ),
  mcq(
    "mll2-u1-opinion-evidence-q14",
    "foundation",
    "Which is an opinion rather than a fact?",
    [
      "The character wore a red coat",
      "I think the red coat made her look brave",
      "The story is set in London",
      "There are three chapters",
    ],
    1,
    principle(
      "definition",
      "Opinion",
      "An opinion is what you think; a fact is what the text states.",
    ),
    "Criterion A (Analysing): 'I think... made her look brave' is an interpretation — opinion — (b).",
    "**(b)** I think the red coat made her look brave",
  ),
  open(
    "mll2-u1-opinion-evidence-q15",
    "core",
    2,
    "Give an opinion about the mood of this passage and support it with evidence.",
    principle(
      "technique",
      "PEA response",
      "State the mood, quote a detail, explain the effect.",
    ),
    [
      {
        reasoning:
          "Criterion A (Analysing): opinion — the mood is tense and uneasy.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): evidence — 'the floorboards groaned', 'every shadow seemed to move'.",
        evidence: "every shadow seemed to move",
        marks: 1,
        markCode: "A",
      },
    ],
    "The mood is tense — 'the floorboards groaned' and 'every shadow seemed to move' create unease.",
    {
      title: "The Old House",
      author: "Written for Akademik Space",
      text: "The floorboards groaned underfoot. Every shadow seemed to move. Somewhere above, a door opened — then closed again.",
    },
  ),
  open(
    "mll2-u1-opinion-evidence-q16",
    "challenge",
    5,
    "Read this passage.",
    principle(
      "technique",
      "PEA response",
      "Opinion + exact quotation + explanation of why it supports the point.",
    ),
    [
      {
        part: "a",
        reasoning:
          "Criterion A (Analysing): opinion — the friendship is gentle, patient and mutual.",
        marks: 1,
        markCode: "A",
      },
      {
        part: "b",
        reasoning:
          "Criterion A (Analysing): quotation — 'he learned to say her name correctly' or 'she taught him the game'.",
        marks: 1,
        markCode: "A",
      },
      {
        part: "b",
        reasoning:
          "Criterion D (Using language): quotation marks and exact wording.",
        marks: 1,
        markCode: "D",
      },
      {
        part: "c",
        reasoning:
          "Criterion A (Analysing): learning names/games shows effort and care — friendship grows through patience.",
        marks: 1,
        markCode: "A",
      },
      {
        part: "c",
        reasoning:
          "Criterion A (Analysing): the detail proves the friendship is mutual and developing, not instant.",
        marks: 1,
        markCode: "A",
      },
    ],
    "(a) Gentle, patient friendship. (b) 'he learned to say her name correctly'. (c) Effort to learn names shows care — friendship grows through patience.",
    {
      title: "The New Player",
      author: "Written for Akademik Space",
      text: "Kofi did not know the rules, but he watched every move. She did not laugh at his mistakes. By the third game, he had learned to say her name correctly — and she had learned to trust his hands.",
    },
    [
      { label: "a", prompt: "Give an opinion about the friendship.", marks: 1 },
      { label: "b", prompt: "Support it with a short quotation.", marks: 2 },
      {
        label: "c",
        prompt: "Explain how the quotation supports your opinion.",
        marks: 2,
      },
    ],
  ),
];

export const compareRespondQuestions: Question[] = [
  mcq(
    "mll2-u1-compare-respond-q5",
    "foundation",
    "Which connective best introduces a similarity?",
    ["Whereas", "Similarly", "However", "But"],
    1,
    principle(
      "convention",
      "Comparison connectives",
      "'Similarly' and 'both' show similarity; 'whereas' shows contrast.",
    ),
    "Criterion D (Using language): 'similarly' signals likeness — (b).",
    "**(b)** Similarly",
    undefined,
    "D",
  ),
  numeric(
    "mll2-u1-compare-respond-q6",
    "foundation",
    "How many similarities can you identify between the two stories?",
    3,
    principle(
      "technique",
      "Comparative analysis",
      "Comparisons identify both similarities and differences.",
    ),
    "Criterion A (Analysing): both feature a child, a lost item and a kind stranger who returns it — 3 similarities.",
    "3",
    {
      title: "Two Stories",
      author: "Written for Akademik Space",
      text: "Story A: A child loses a scarf and a stranger returns it.\n\nStory B: A child loses a glove and a stranger returns it.",
    },
  ),
  mcq(
    "mll2-u1-compare-respond-q7",
    "core",
    "What should a balanced comparison include?",
    [
      "Only differences",
      "Only similarities",
      "Both similarities and differences",
      "The author's biography",
    ],
    2,
    principle(
      "technique",
      "Balanced comparison",
      "A good comparison gives both sides.",
    ),
    "Criterion A (Analysing): balanced comparison includes similarities and differences — (c).",
    "**(c)** Both similarities and differences",
  ),
  open(
    "mll2-u1-compare-respond-q8",
    "core",
    2,
    "Compare these two endings — one similarity and one difference.",
    principle(
      "technique",
      "Comparative analysis",
      "Use 'both' for similarities and 'whereas' for differences.",
    ),
    [
      {
        reasoning:
          "Criterion A (Analysing): similarity — both end with the character choosing kindness.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): difference — Story A resolves happily; Story B ends with the character alone but wiser.",
        marks: 1,
        markCode: "A",
      },
    ],
    "Both end with kindness; A is happy and resolved, whereas B is lonely but wiser.",
    {
      title: "Two Endings",
      author: "Written for Akademik Space",
      text: "Ending A: 'She shared her bread, and they ate together under the stars.'\n\nEnding B: 'He shared his bread, then walked home alone — but he understood something he never had before.'",
    },
  ),
  mcq(
    "mll2-u1-compare-respond-q9",
    "challenge",
    "Two readers respond differently to the same sad ending. What should you compare to judge their responses?",
    [
      "Their ages",
      "The evidence each reader uses",
      "The length of their answers",
      "The colour of the book",
    ],
    1,
    principle(
      "technique",
      "Comparing responses",
      "Responses are judged by the evidence they select.",
    ),
    "Criterion A (Analysing): compare the evidence each response uses — (b).",
    "**(b)** The evidence each reader uses",
  ),
  open(
    "mll2-u1-compare-respond-q10",
    "challenge",
    3,
    "Explain how these two descriptions of the same storm create different effects.",
    principle(
      "technique",
      "Stylistic comparison",
      "Word choice and detail level shape emotional effect.",
    ),
    [
      {
        reasoning:
          "Criterion A (Analysing): Version A is factual and brief; Version B uses imagery and detail.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): Version B creates tension through 'howled' and 'shattered'; Version A stays distant.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): B makes the reader feel the storm; A only reports it.",
        marks: 1,
        markCode: "A",
      },
    ],
    "A is brief/factual; B uses imagery ('howled', 'shattered') to create fear — B is more immersive.",
    {
      title: "The Storm",
      author: "Written for Akademik Space",
      text: "Version A: 'The storm damaged several roofs and caused power cuts.'\n\nVersion B: 'The storm howled through the night, and the wind shattered windows like gunfire.'",
    },
  ),
  mcq(
    "mll2-u1-compare-respond-q11",
    "foundation",
    "Which phrase best contrasts two texts?",
    [
      "Both stories are about courage",
      "In contrast, Story A is hopeful whereas Story B is bleak",
      "Similarly, both use dialogue",
      "And then the story ends",
    ],
    1,
    principle(
      "convention",
      "Comparison connectives",
      "'In contrast' and 'whereas' signal difference.",
    ),
    "Criterion D (Using language): 'in contrast'/'whereas' mark contrast — (b).",
    "**(b)** In contrast, Story A is hopeful whereas Story B is bleak",
    undefined,
    "D",
  ),
  numeric(
    "mll2-u1-compare-respond-q12",
    "core",
    "How many differences are clearly shown between the two versions?",
    2,
    principle(
      "technique",
      "Comparative analysis",
      "Differences can be in tone, detail and effect.",
    ),
    "Criterion A (Analysing): tone (formal vs casual) and detail level (brief vs vivid) are two differences — 2.",
    "2",
    {
      title: "Two Notices",
      author: "Written for Akademik Space",
      text: "Notice A: 'The library will be closed on Monday for maintenance.'\n\nNotice B: 'Hey — no library Monday! We're fixing the place up, back Tuesday!'",
    },
  ),
  open(
    "mll2-u1-compare-respond-q13",
    "challenge",
    3,
    "Compare the two characters — what does each one's choice reveal?",
    principle(
      "technique",
      "Character comparison",
      "Compare actions, motivations and outcomes.",
    ),
    [
      {
        reasoning:
          "Criterion A (Analysing): Ana shares her lunch; Ben keeps his for himself — different values.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): Ana's choice creates friendship; Ben's choice protects his own comfort but isolates him.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): the contrast suggests different themes — generosity vs self-preservation.",
        marks: 1,
        markCode: "A",
      },
    ],
    "Ana chooses generosity and gains connection; Ben chooses self-protection and stays isolated — the contrast reveals different values.",
    {
      title: "Lunch Choices",
      author: "Written for Akademik Space",
      text: "Ana saw the new student eating bread alone. She shared her sandwich.\n\nBen saw the same student and moved his tray to the other side of the hall.",
    },
  ),
  mcq(
    "mll2-u1-compare-respond-q14",
    "foundation",
    "When comparing two texts, what should you look at first?",
    [
      "Their covers",
      "Characters, events, settings and feelings",
      "The price",
      "The author's shoe size",
    ],
    1,
    principle(
      "skill",
      "Comparison criteria",
      "Compare characters, settings, events, feelings and purposes.",
    ),
    "Criterion A (Analysing): compare key story elements — (b).",
    "**(b)** Characters, events, settings and feelings",
  ),
  open(
    "mll2-u1-compare-respond-q15",
    "core",
    2,
    "Give one similarity and one difference between these two openings.",
    principle(
      "technique",
      "Comparative analysis",
      "Identify shared elements and contrasting choices.",
    ),
    [
      {
        reasoning:
          "Criterion A (Analysing): similarity — both describe a character entering a room.",
        marks: 1,
        markCode: "A",
      },
      {
        reasoning:
          "Criterion A (Analysing): difference — A uses calm sensory detail; B uses abrupt action.",
        marks: 1,
        markCode: "A",
      },
    ],
    "Both describe entering a room; A is calm and detailed whereas B is abrupt and action-focused.",
    {
      title: "Two Openings",
      author: "Written for Akademik Space",
      text: "Opening A: 'The door opened slowly. Warm light spilled across the dusty floor.'\n\nOpening B: 'She burst through the door, shouting before she even saw anyone.'",
    },
  ),
  open(
    "mll2-u1-compare-respond-q16",
    "challenge",
    5,
    "Read these two accounts of the same event.",
    principle(
      "technique",
      "Comparative stylistic analysis",
      "Different diction and structure create different effects.",
    ),
    [
      {
        part: "a",
        reasoning:
          "Criterion A (Analysing): both describe a fire and people fleeing — same event.",
        marks: 1,
        markCode: "A",
      },
      {
        part: "b",
        reasoning:
          "Criterion A (Analysing): A is brief/factual; B uses imagery and emotion.",
        marks: 1,
        markCode: "A",
      },
      {
        part: "b",
        reasoning:
          "Criterion A (Analysing): A tells what happened; B shows how it felt.",
        marks: 1,
        markCode: "A",
      },
      {
        part: "c",
        reasoning:
          "Criterion A (Analysing): B creates more emotion — 'screamed', 'grabbed', 'watched' make us feel panic and loss.",
        marks: 1,
        markCode: "A",
      },
      {
        part: "c",
        reasoning:
          "Criterion A (Analysing): A is distant and factual — informative but not moving.",
        marks: 1,
        markCode: "A",
      },
    ],
    "(a) Same event. (b) A factual/brief; B vivid/emotional. (c) B is more moving — imagery and human detail create feeling.",
    {
      title: "The Fire",
      author: "Written for Akademik Space",
      text: "Version A: 'The fire destroyed the shop. Several people were treated for smoke inhalation.'\n\nVersion B: 'Flames leapt from shelf to shelf. Shoppers screamed and grabbed whatever they could carry as smoke filled the air.'",
    },
    [
      { label: "a", prompt: "State one similarity.", marks: 1 },
      { label: "b", prompt: "Describe two differences in style.", marks: 2 },
      {
        label: "c",
        prompt: "Explain which creates more emotion and why.",
        marks: 2,
      },
    ],
  ),
];
