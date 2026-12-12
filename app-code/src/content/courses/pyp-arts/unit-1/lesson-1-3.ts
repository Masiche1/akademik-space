import type { Lesson } from "../../../types.ts";
import { mcqQ, openQ } from "../helpers.ts";

export const lesson13: Lesson = {
  id: "pypa-u1-lesson-1-3",
  code: "1-3",
  title: "Drama and Movement",
  goal: "I CAN use drama elements and movement qualities to create, present and communicate ideas.",
  standards: [
    "PYP Arts: Drama",
    "PYP Arts: Dance",
    "PYP Arts: Creating",
    "PYP transdisciplinary theme: How We Express Ourselves",
  ],
  vocabulary: [
    { term: "Character", definition: "A person or role played in a drama." },
    {
      term: "Setting",
      definition: "The time and place where a drama happens.",
    },
    {
      term: "Conflict",
      definition: "A problem or struggle that gives a story movement.",
    },
    { term: "Role", definition: "The part a performer plays." },
    {
      term: "Movement",
      definition: "The way the body travels, balances and gestures.",
    },
    {
      term: "Energy",
      definition:
        "The force or quality of movement, such as strong, light or flowing.",
    },
  ],
  concepts: [
    {
      id: "pypa-u1-drama-elements",
      title: "Drama elements",
      skill:
        "Use character, setting and conflict to create and perform simple dramas.",
      lesson: {
        sections: [
          {
            heading: "Stories need characters and settings",
            body: "In drama, **characters** are the people or roles acted out. The **setting** tells where and when the story happens. A strong drama has a clear **conflict**, such as wanting something, solving a problem or facing a challenge.",
          },
          {
            heading: "Performing with intention",
            body: "Actors use voice, body and facial expression to show character. They listen to each other, stay in role and respond to the situation. Rehearsal helps performers learn lines, timing and teamwork.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypa-u1-l13-c1-q1",
          "foundation",
          "Which element tells where and when a drama happens?",
          [
            ["a", "Character"],
            ["b", "Setting"],
            ["c", "Conflict"],
            ["d", "Audience"],
          ],
          "b",
          [
            [
              "definition",
              "Setting",
              "The setting is the time and place of a drama.",
            ],
          ],
          [
            [
              "Setting gives time and place; character is the role, conflict is the problem.",
              1,
              "B",
            ],
          ],
          "**(b)** Setting",
          ["Confusing setting with character or conflict."],
        ),
        openQ(
          "pypa-u1-l13-c1-q2",
          "core",
          2,
          "Name two drama elements and explain what each does.",
          [
            [
              "definition",
              "Drama elements",
              "Character, setting and conflict structure a drama.",
            ],
          ],
          [
            ["Name one element such as character and its role.", 1, "M"],
            [
              "Name a second element such as setting or conflict and its role.",
              1,
              "A",
            ],
          ],
          "Example: character is the role played; conflict is the problem that creates action.",
          {
            commonErrors: [
              "Listing elements without explaining.",
              "Only naming one element.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l13-c1-q3",
          "challenge",
          3,
          "Explain why conflict is important in a drama.",
          [
            [
              "principle",
              "Dramatic conflict",
              "Conflict creates tension and gives characters reasons to act.",
            ],
          ],
          [
            ["Conflict gives the story a problem to solve.", 1, "M"],
            [
              "It makes characters make choices and reveals their feelings.",
              1,
              "M",
            ],
            ["Conclude that without conflict, drama may feel flat.", 1, "A"],
          ],
          "Conflict creates tension, motivates characters and gives the audience something to follow.",
          {
            commonErrors: [
              "Thinking conflict means fighting only.",
              "Ignoring character motivation.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l13-c1-q4",
          "challenge",
          6,
          "Plan a 1-minute drama about sharing a playground.",
          [
            [
              "skill",
              "Drama planning",
              "A short drama needs a setting, characters, conflict and resolution.",
            ],
            [
              "context",
              "Playground",
              "The story should show a problem and a fair solution.",
            ],
          ],
          [
            ["a", "Name the setting and two characters.", 1, "M"],
            [
              "a",
              "Example: playground; two children who want the same swing.",
              1,
              "A",
            ],
            ["b", "Identify the conflict and a possible resolution.", 1, "M"],
            [
              "b",
              "Conflict: both want the swing; resolution: take turns or find another game.",
              1,
              "R",
            ],
            [
              "c",
              "Suggest one performance choice to show the conflict clearly.",
              1,
              "M",
            ],
            [
              "c",
              "Example: voice tone, facial expression or slow movement toward the swing.",
              1,
              "A",
            ],
          ],
          "(a) Playground, two children. (b) Both want swing; take turns. (c) Voice/expression shows frustration.",
          {
            parts: [
              { label: "a", prompt: "Name setting and characters.", marks: 2 },
              {
                label: "b",
                prompt: "Identify conflict and resolution.",
                marks: 2,
              },
              {
                label: "c",
                prompt: "Suggest one performance choice.",
                marks: 2,
              },
            ],
            commonErrors: [
              "No clear conflict.",
              "Resolution ignores fairness.",
            ],
          },
        ),
        mcqQ(
          "pypa-u1-l13-c1-q5",
          "foundation",
          "In drama, what is a 'character'?",
          [
            ["a", "The place where the story happens"],
            ["b", "The person or role being acted out"],
            ["c", "The problem in the story"],
            ["d", "The audience"],
          ],
          "b",
          [
            [
              "definition",
              "Character",
              "A character is a person or role played in a drama.",
            ],
          ],
          [
            [
              "Character is the role; setting is time/place; conflict is the problem.",
              1,
              "B",
            ],
          ],
          "**(b)** The person or role being acted out",
          ["Confusing character with setting or conflict."],
        ),
        mcqQ(
          "pypa-u1-l13-c1-q6",
          "foundation",
          "What gives a drama its problem or struggle?",
          [
            ["a", "The setting"],
            ["b", "The conflict"],
            ["c", "The costumes"],
            ["d", "The audience"],
          ],
          "b",
          [
            [
              "definition",
              "Conflict",
              "Conflict is the problem or struggle that gives a story movement.",
            ],
          ],
          [["Conflict creates the struggle; setting is where/when.", 1, "B"]],
          "**(b)** The conflict",
          ["Confusing conflict with setting."],
        ),
        mcqQ(
          "pypa-u1-l13-c1-q7",
          "core",
          "Which drama element tells when the story happens?",
          [
            ["a", "Character"],
            ["b", "Setting"],
            ["c", "Conflict"],
            ["d", "Role"],
          ],
          "b",
          [
            [
              "definition",
              "Setting",
              "The setting includes the time and place of the drama.",
            ],
          ],
          [
            [
              "Setting covers time and place; character is the role played.",
              1,
              "B",
            ],
          ],
          "**(b)** Setting",
          ["Confusing 'when' with 'who'."],
        ),
        mcqQ(
          "pypa-u1-l13-c1-q8",
          "core",
          "What should performers do during rehearsal?",
          [
            ["a", "Ignore their lines"],
            ["b", "Practise lines, timing and teamwork"],
            ["c", "Only watch others"],
            ["d", "Perform for an audience"],
          ],
          "b",
          [
            [
              "technique",
              "Rehearsal",
              "Rehearsal helps performers learn lines, timing, cues and teamwork.",
            ],
          ],
          [
            [
              "Rehearsal builds accuracy and coordination before the performance.",
              1,
              "B",
            ],
          ],
          "**(b)** Practise lines, timing and teamwork",
          ["Thinking rehearsal is optional."],
        ),
        mcqQ(
          "pypa-u1-l13-c1-q9",
          "challenge",
          "Why might a character speak loudly and stamp their feet?",
          [
            ["a", "To show they are angry or frustrated"],
            ["b", "To show they are asleep"],
            ["c", "To show they are happy"],
            ["d", "To show they are confused"],
          ],
          "a",
          [
            [
              "technique",
              "Voice and body expression",
              "Loud voice and strong movement can show anger or frustration.",
            ],
          ],
          [
            [
              "Loud voice plus stamping suggests strong emotion like anger.",
              1,
              "B",
            ],
          ],
          "**(a)** To show they are angry or frustrated",
          ["Ignoring how voice and body show emotion."],
        ),
        {
          id: "pypa-u1-l13-c1-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A play has three scenes lasting 4 minutes, 6 minutes and 2 minutes. (a) How long is the longest scene? (b) How long is the whole play?",
          response: {
            type: "numeric",
            parts: [
              { label: "Longest scene (minutes)", answer: 6, unit: "min" },
              { label: "Total play (minutes)", answer: 12, unit: "min" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Scene timing",
                statement:
                  "Scene lengths can be compared and added to find total running time.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Compare the three scene lengths: 4, 6 and 2 minutes; the longest is 6.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Add all scenes: 4 + 6 + 2 = 12 minutes.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 6 minutes (b) 12 minutes",
            commonErrors: [
              "Adding instead of comparing for the longest scene.",
              "Miscounting the total.",
            ],
          },
        },
        openQ(
          "pypa-u1-l13-c1-q11",
          "core",
          2,
          "Name two ways an actor can show a character's feelings without words.",
          [
            [
              "technique",
              "Physical expression",
              "Facial expressions, body posture and gestures communicate emotion.",
            ],
          ],
          [
            ["Name one way such as facial expression or body posture.", 1, "M"],
            ["Name a second way such as gesture or movement quality.", 1, "A"],
          ],
          "Examples: facial expression, body posture, gestures, how they move (fast/slow, strong/light).",
          {
            commonErrors: [
              "Only naming one way.",
              "Suggesting spoken words instead of silent expression.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l13-c1-q12",
          "core",
          2,
          "Describe the difference between a setting and a conflict in a drama.",
          [
            [
              "definition",
              "Setting vs conflict",
              "Setting is where/when; conflict is the problem that drives action.",
            ],
          ],
          [
            ["Setting describes the time and place.", 1, "M"],
            ["Conflict is the struggle or problem characters face.", 1, "A"],
          ],
          "Setting tells where and when; conflict is the problem that gives the story movement.",
          {
            commonErrors: [
              "Using the terms interchangeably.",
              "Only describing one element.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l13-c1-q13",
          "challenge",
          3,
          "Explain why a good drama usually needs a resolution.",
          [
            [
              "principle",
              "Resolution",
              "A resolution shows what happens after the conflict and gives closure to the story.",
            ],
          ],
          [
            ["The conflict creates tension the audience follows.", 1, "M"],
            [
              "A resolution shows how the problem is solved or changes.",
              1,
              "M",
            ],
            [
              "Conclude that without resolution the story feels unfinished.",
              1,
              "A",
            ],
          ],
          "A resolution answers the conflict and gives the audience closure; without it the drama feels incomplete.",
          {
            commonErrors: [
              "Thinking conflict alone is enough.",
              "Ignoring the audience's need for closure.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l13-c1-q14",
          "challenge",
          3,
          "Compare a comedy and a tragedy in terms of conflict and ending.",
          [
            [
              "comparison",
              "Comedy vs tragedy",
              "Comedies resolve happily; tragedies end sadly or with loss.",
            ],
          ],
          [
            ["Both need conflict, but comedy's conflict is lighter.", 1, "M"],
            ["Comedy ends happily; tragedy ends sadly or with loss.", 1, "M"],
            [
              "Conclude the ending type changes the audience's feeling.",
              1,
              "A",
            ],
          ],
          "Both use conflict; comedies resolve happily while tragedies end with sadness or loss.",
          {
            commonErrors: [
              "Thinking only tragedy has conflict.",
              "Not comparing endings.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l13-c1-q15",
          "challenge",
          6,
          "Write a 3-line dialogue between two characters meeting for the first time.",
          [
            [
              "skill",
              "Dialogue writing",
              "Good dialogue reveals character and moves the story through short spoken exchanges.",
            ],
            [
              "context",
              "First meeting",
              "The lines should show characters getting to know each other.",
            ],
          ],
          [
            ["a", "Write the first line that introduces a character.", 1, "M"],
            ["a", "Example: 'Hi, I'm Sam. Is this seat free?'", 1, "A"],
            [
              "b",
              "Write two lines where characters respond to each other.",
              1,
              "M",
            ],
            ["b", "Example: answers the question and asks one back.", 1, "R"],
            [
              "c",
              "Explain how your dialogue shows the characters' personalities.",
              1,
              "M",
            ],
            [
              "c",
              "Example: polite words show friendliness; word choice hints at personality.",
              1,
              "A",
            ],
          ],
          "(a) 'Hi, I'm Sam. Is this seat free?' (b) Response and question back. (c) Polite words show friendliness.",
          {
            parts: [
              { label: "a", prompt: "Write line 1.", marks: 2 },
              { label: "b", prompt: "Write lines 2-3.", marks: 2 },
              { label: "c", prompt: "Explain personality shown.", marks: 2 },
            ],
            commonErrors: [
              "Lines that do not respond to each other.",
              "No character voice.",
            ],
          },
        ),
        mcqQ(
          "pypa-u1-l13-c1-q16",
          "challenge",
          "Which is the best example of a conflict in a story?",
          [
            ["a", "Two friends playing happily together"],
            ["b", "Two children wanting the same swing at the same time"],
            ["c", "A character describing the weather"],
            ["d", "Everyone agreeing on lunch"],
          ],
          "b",
          [
            [
              "definition",
              "Conflict",
              "Conflict is a problem or struggle, such as wanting the same thing.",
            ],
          ],
          [
            [
              "Wanting the same swing creates a struggle; agreeing or describing weather is not conflict.",
              1,
              "B",
            ],
          ],
          "**(b)** Two children wanting the same swing at the same time",
          ["Confusing conflict with any event or disagreement-free moment."],
        ),
      ],
    },
    {
      id: "pypa-u1-movement-dance",
      title: "Movement and dance",
      skill:
        "Use body, space, time and energy to create movement phrases and simple dances.",
      lesson: {
        sections: [
          {
            heading: "Movement has elements",
            body: "Dancers use **body** (which body parts move), **space** (where and how they move), **time** (fast/slow, beat) and **energy** (strong/light/flowing). Changing one element can change the meaning completely.",
          },
          {
            heading: "Movement communicates",
            body: "A sharp, strong movement may feel angry; a slow, flowing movement may feel sad or peaceful. Movement can tell stories without words. Students should move safely, warm up and respect personal space.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypa-u1-l13-c2-q1",
          "foundation",
          "Which movement element describes how forceful or gentle a movement is?",
          [
            ["a", "Space"],
            ["b", "Time"],
            ["c", "Energy"],
            ["d", "Body"],
          ],
          "c",
          [
            [
              "definition",
              "Energy",
              "Energy is the force or quality of movement.",
            ],
          ],
          [
            [
              "Energy describes force; space is location, time is speed/rhythm, body is which parts move.",
              1,
              "B",
            ],
          ],
          "**(c)** Energy",
          ["Confusing energy with space or time."],
        ),
        openQ(
          "pypa-u1-l13-c2-q2",
          "core",
          2,
          "Name two movement elements and explain what each controls.",
          [
            [
              "definition",
              "Movement elements",
              "Body, space, time and energy shape movement.",
            ],
          ],
          [
            ["Name one element such as space and what it controls.", 1, "M"],
            [
              "Name a second element such as energy or time and what it controls.",
              1,
              "A",
            ],
          ],
          "Example: space controls where you move; energy controls how forcefully you move.",
          {
            commonErrors: [
              "Naming elements without functions.",
              "Only giving one element.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l13-c2-q3",
          "challenge",
          3,
          "Explain how changing one movement element can change meaning.",
          [
            [
              "principle",
              "Movement meaning",
              "Elements combine to communicate emotion and story.",
            ],
          ],
          [
            ["Choose one element, such as energy or time.", 1, "M"],
            [
              "Show how changing it changes the feeling, e.g. slow/soft vs fast/strong.",
              1,
              "M",
            ],
            ["Conclude that deliberate choices create expression.", 1, "A"],
          ],
          "Changing energy or time can turn a calm movement into an excited or angry one.",
          {
            commonErrors: [
              "Changing all elements without analysis.",
              "Not linking change to meaning.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l13-c2-q4",
          "challenge",
          6,
          "Create an 8-count movement phrase about weather.",
          [
            [
              "skill",
              "Movement composition",
              "A phrase uses body, space, time and energy in sequence.",
            ],
            [
              "context",
              "Weather",
              "The movement should suggest wind, rain, sun or storm.",
            ],
          ],
          [
            [
              "a",
              "Choose one weather type and name the element you will emphasise.",
              1,
              "M",
            ],
            ["a", "Example: storm; strong energy and sharp movements.", 1, "A"],
            ["b", "Describe two movements for the phrase.", 1, "M"],
            [
              "b",
              "Example: arms slash for wind; fingers flick for rain.",
              1,
              "R",
            ],
            ["c", "Explain how the movements communicate the weather.", 1, "M"],
            [
              "c",
              "Strong, fast movements suggest storm; slow, smooth suggest calm.",
              1,
              "A",
            ],
          ],
          "(a) Storm/strong energy. (b) Arms slash, fingers flick. (c) Strong fast movements suggest storm.",
          {
            parts: [
              { label: "a", prompt: "Choose weather and element.", marks: 2 },
              { label: "b", prompt: "Describe two movements.", marks: 2 },
              { label: "c", prompt: "Explain communication.", marks: 2 },
            ],
            commonErrors: [
              "No clear weather idea.",
              "Movements not linked to elements.",
            ],
          },
        ),
        mcqQ(
          "pypa-u1-l13-c2-q5",
          "foundation",
          "Which movement element describes where and how you move in space?",
          [
            ["a", "Body"],
            ["b", "Space"],
            ["c", "Time"],
            ["d", "Energy"],
          ],
          "b",
          [
            [
              "definition",
              "Space",
              "Space describes where the body travels and how it relates to the room or floor.",
            ],
          ],
          [
            [
              "Space is about location and pathways; time is speed, energy is force.",
              1,
              "B",
            ],
          ],
          "**(b)** Space",
          ["Confusing space with time or energy."],
        ),
        mcqQ(
          "pypa-u1-l13-c2-q6",
          "foundation",
          "Which movement element describes how fast or slow a movement is?",
          [
            ["a", "Body"],
            ["b", "Space"],
            ["c", "Time"],
            ["d", "Energy"],
          ],
          "c",
          [
            [
              "definition",
              "Time",
              "Time in dance describes speed, duration and rhythm of movements.",
            ],
          ],
          [
            [
              "Time controls speed; space controls location; energy controls force.",
              1,
              "B",
            ],
          ],
          "**(c)** Time",
          ["Confusing time with space or energy."],
        ),
        mcqQ(
          "pypa-u1-l13-c2-q7",
          "core",
          "What does 'flowing' movement energy feel like?",
          [
            ["a", "Sharp and sudden"],
            ["b", "Smooth and continuous"],
            ["c", "Frozen and still"],
            ["d", "Heavy and stomping"],
          ],
          "b",
          [
            [
              "definition",
              "Flowing energy",
              "Flowing energy moves smoothly and continuously, like water or wind.",
            ],
          ],
          [
            [
              "Flowing energy is smooth and continuous; sharp energy is sudden.",
              1,
              "B",
            ],
          ],
          "**(b)** Smooth and continuous",
          ["Confusing flowing with sharp or heavy energy."],
        ),
        mcqQ(
          "pypa-u1-l13-c2-q8",
          "core",
          "Which body part would most naturally show 'waving'?",
          [
            ["a", "Arms"],
            ["b", "Feet only"],
            ["c", "Elbows only"],
            ["d", "Head only"],
          ],
          "a",
          [
            [
              "definition",
              "Body element",
              "The body element selects which parts move; arms naturally wave.",
            ],
          ],
          [
            [
              "Arms are the natural choice for waving; other parts could assist but not lead.",
              1,
              "B",
            ],
          ],
          "**(a)** Arms",
          ["Choosing body parts without thinking about the action."],
        ),
        mcqQ(
          "pypa-u1-l13-c2-q9",
          "challenge",
          "How could a dancer change a movement to show sadness instead of happiness?",
          [
            ["a", "Move faster and stronger"],
            ["b", "Slow down, use softer energy and curved shapes"],
            ["c", "Jump higher"],
            ["d", "Use more space"],
          ],
          "b",
          [
            [
              "principle",
              "Movement meaning",
              "Slower time, lighter energy and curved shapes can communicate sadness.",
            ],
          ],
          [
            [
              "Slow, soft, curved movements feel sad; fast, strong, sharp feel happy or excited.",
              1,
              "B",
            ],
          ],
          "**(b)** Slow down, use softer energy and curved shapes",
          ["Changing elements without linking to emotion."],
        ),
        {
          id: "pypa-u1-l13-c2-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A class dance has 4 sections, and each section has 8 counts. (a) How many counts are in each section? (b) How many counts are in the whole dance?",
          response: {
            type: "numeric",
            parts: [
              { label: "Counts per section", answer: 8 },
              { label: "Total counts", answer: 32 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Counting beats",
                statement:
                  "A count is one beat; totals are found by multiplying sections by counts per section.",
              },
            ],
            steps: [
              {
                reasoning: "Read the counts given for one section.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Multiply 8 counts by 4 sections to get 32 counts.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 8 (b) 32",
            commonErrors: [
              "Adding instead of multiplying.",
              "Forgetting there are 4 sections.",
            ],
          },
        },
        openQ(
          "pypa-u1-l13-c2-q11",
          "core",
          2,
          "Name two ways to move safely during a dance activity.",
          [
            [
              "technique",
              "Safe movement",
              "Dancers warm up, move in personal space and avoid unsafe actions.",
            ],
          ],
          [
            ["Name one safety rule such as warming up first.", 1, "M"],
            [
              "Name a second such as watching personal space or moving carefully on the floor.",
              1,
              "A",
            ],
          ],
          "Examples: warm up, move carefully, respect personal space, avoid running with sharp objects.",
          {
            commonErrors: [
              "Only naming one rule.",
              "Safety rules unrelated to movement.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l13-c2-q12",
          "core",
          2,
          "Describe how a dancer could use space in a movement phrase.",
          [
            [
              "definition",
              "Space element",
              "Space includes levels, directions and pathways through the room.",
            ],
          ],
          [
            [
              "Name one use of space such as moving high to low or travelling across the floor.",
              1,
              "M",
            ],
            [
              "Explain how it changes the phrase, e.g. travelling suggests journey.",
              1,
              "A",
            ],
          ],
          "Example: moving from a high level down to the floor shows falling or settling.",
          {
            commonErrors: [
              "Only naming space without describing use.",
              "Ignoring levels or directions.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l13-c2-q13",
          "challenge",
          3,
          "Explain why dancers warm up before moving.",
          [
            [
              "principle",
              "Warm-up",
              "Warming up prepares muscles and joints, reduces injury risk and improves movement quality.",
            ],
          ],
          [
            ["Warm-up prepares the body for movement.", 1, "M"],
            ["It reduces the chance of strains or injuries.", 1, "M"],
            ["Conclude that warm-up supports safe, better dancing.", 1, "A"],
          ],
          "Warming up prepares muscles, reduces injury risk and helps movements feel better.",
          {
            commonErrors: [
              "Thinking warm-up is only for sport.",
              "Ignoring injury prevention.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l13-c2-q14",
          "challenge",
          3,
          "Compare a sharp movement and a smooth movement. What might each suggest?",
          [
            [
              "comparison",
              "Movement qualities",
              "Sharp movements feel sudden or strong; smooth movements feel gentle or flowing.",
            ],
          ],
          [
            ["Sharp movement suggests suddenness, energy or anger.", 1, "M"],
            ["Smooth movement suggests calm, flow or sadness.", 1, "M"],
            ["Conclude the quality of movement carries meaning.", 1, "A"],
          ],
          "Sharp suggests energy or anger; smooth suggests calm or sadness — quality carries meaning.",
          {
            commonErrors: [
              "Only describing one movement type.",
              "Not linking quality to feeling.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l13-c2-q15",
          "challenge",
          6,
          "Create a 4-count movement phrase showing 'wind'.",
          [
            [
              "skill",
              "Movement composition",
              "A movement phrase uses body, space, time and energy to communicate an idea.",
            ],
            [
              "context",
              "Wind",
              "Movements should suggest air moving — swirls, gusts or leaves flying.",
            ],
          ],
          [
            [
              "a",
              "Choose one movement element you will emphasise for wind.",
              1,
              "M",
            ],
            ["a", "Example: flowing energy and circular space paths.", 1, "A"],
            ["b", "Describe two movements for the 4-count phrase.", 1, "M"],
            [
              "b",
              "Example: arms swirl overhead; body sways side to side.",
              1,
              "R",
            ],
            ["c", "Explain how the movements suggest wind.", 1, "M"],
            [
              "c",
              "Example: flowing, circular motions mimic moving air.",
              1,
              "A",
            ],
          ],
          "(a) Flowing energy, circular paths. (b) Arms swirl, body sways. (c) Flowing circular motions mimic wind.",
          {
            parts: [
              { label: "a", prompt: "Choose an element.", marks: 2 },
              { label: "b", prompt: "Describe two movements.", marks: 2 },
              { label: "c", prompt: "Explain wind connection.", marks: 2 },
            ],
            commonErrors: [
              "No clear wind idea.",
              "Movements not linked to elements.",
            ],
          },
        ),
        mcqQ(
          "pypa-u1-l13-c2-q16",
          "challenge",
          "Which pair of movement qualities best shows 'gentle, slow rain'?",
          [
            ["a", "Fast time, strong energy"],
            ["b", "Slow time, light flowing energy"],
            ["c", "Sharp movements, high jumps"],
            ["d", "Stillness, no movement"],
          ],
          "b",
          [
            [
              "principle",
              "Movement meaning",
              "Slow time plus light flowing energy communicates gentle rain.",
            ],
          ],
          [
            [
              "Slow and flowing matches gentle rain; fast and strong would suggest storm.",
              1,
              "B",
            ],
          ],
          "**(b)** Slow time, light flowing energy",
          ["Ignoring how time and energy combine for meaning."],
        ),
      ],
    },
  ],
};
