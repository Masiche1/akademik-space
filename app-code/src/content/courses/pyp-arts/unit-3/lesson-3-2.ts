import type { Lesson } from "../../../types.ts";
import { mcqQ, openQ } from "../helpers.ts";

export const lesson32: Lesson = {
  id: "pypa-u3-lesson-3-2",
  code: "3-2",
  title: "Digital and Media Arts",
  goal: "I CAN use simple digital tools to create art and analyse how media shapes messages and audiences.",
  standards: [
    "PYP Arts: Media",
    "PYP Arts: Creating",
    "PYP Arts: Responding",
    "PYP transdisciplinary theme: How We Express Ourselves",
  ],
  vocabulary: [
    {
      term: "Digital art",
      definition: "Art made or edited using computers, tablets or phones.",
    },
    {
      term: "Animation",
      definition:
        "Moving images created by showing a sequence of pictures quickly.",
    },
    {
      term: "Editing",
      definition: "Changing an image, video or sound to improve or alter it.",
    },
    {
      term: "Audience",
      definition: "The people who see or hear a media message.",
    },
    {
      term: "Message",
      definition:
        "The idea or information an artwork or media piece communicates.",
    },
    {
      term: "Permission",
      definition:
        "Agreement from someone before using their image, work or story.",
    },
  ],
  concepts: [
    {
      id: "pypa-u3-digital-creation",
      title: "Digital creation",
      skill:
        "Use simple digital tools such as drawing apps, animation and photo editing to create media art.",
      lesson: {
        sections: [
          {
            heading: "Digital tools expand art",
            body: "Tablets and computers let artists draw, paint, animate and edit images. Layers, undo buttons and filters make experimentation easier. Digital art can be combined with sound, text and video to tell richer stories.",
          },
          {
            heading: "Plan before creating",
            body: "Good digital art still needs a plan: What is the message? Who is the audience? Which tool fits best? Starting with a rough sketch or storyboard helps before using digital effects.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypa-u3-l32-c1-q1",
          "foundation",
          "Which is an example of digital art?",
          [
            ["a", "Watercolour painting"],
            ["b", "A drawing made in a tablet app"],
            ["c", "A clay pot"],
            ["d", "A woven basket"],
          ],
          "b",
          [
            [
              "definition",
              "Digital art",
              "Digital art uses electronic tools such as tablets or computers.",
            ],
          ],
          [
            [
              "A tablet drawing is digital; watercolour, clay and weaving are traditional media.",
              1,
              "B",
            ],
          ],
          "**(b)** A drawing made in a tablet app",
          ["Confusing digital tools with traditional materials."],
        ),
        openQ(
          "pypa-u3-l32-c1-q2",
          "core",
          2,
          "Name two digital tools or techniques an artist might use.",
          [
            [
              "technique",
              "Digital techniques",
              "Tools include drawing apps, layers, filters and animation.",
            ],
          ],
          [
            [
              "Name one tool such as a drawing app or animation software.",
              1,
              "M",
            ],
            ["Name a technique such as layering or editing.", 1, "A"],
          ],
          "Examples: drawing app, photo editor, animation frames, layers, filters.",
          {
            commonErrors: [
              "Only naming hardware without technique.",
              "Only giving one example.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l32-c1-q3",
          "challenge",
          3,
          "Explain why planning is still important in digital art.",
          [
            [
              "principle",
              "Planning",
              "Tools do not replace ideas; planning guides tool use and message.",
            ],
          ],
          [
            ["Digital effects can distract from unclear ideas.", 1, "M"],
            ["Planning helps choose the right tool and audience.", 1, "M"],
            [
              "Conclude that digital art still needs artistic intention.",
              1,
              "A",
            ],
          ],
          "Planning ensures digital tools serve the message rather than replacing artistic intention.",
          {
            commonErrors: [
              "Thinking tools create art automatically.",
              "Ignoring audience or message.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l32-c1-q4",
          "challenge",
          6,
          "Create a 3-frame animation idea about a seed growing.",
          [
            [
              "skill",
              "Animation planning",
              "Frames show change over time to tell a simple story.",
            ],
            [
              "context",
              "Seed growth",
              "Each frame should show a clear stage of growth.",
            ],
          ],
          [
            ["a", "Describe frame 1.", 1, "M"],
            ["a", "Example: seed in soil, small and still.", 1, "A"],
            ["b", "Describe frames 2 and 3.", 1, "M"],
            ["b", "Example: sprout appears, then plant grows leaves.", 1, "R"],
            [
              "c",
              "Explain how animation shows change better than a single image.",
              1,
              "M",
            ],
            [
              "c",
              "Sequence lets viewers see process and time passing.",
              1,
              "A",
            ],
          ],
          "(a) Seed in soil. (b) Sprout then leaves. (c) Sequence shows process over time.",
          {
            parts: [
              { label: "a", prompt: "Describe frame 1.", marks: 2 },
              { label: "b", prompt: "Describe frames 2-3.", marks: 2 },
              { label: "c", prompt: "Explain animation advantage.", marks: 2 },
            ],
            commonErrors: ["No clear progression.", "Frames too similar."],
          },
        ),
        mcqQ(
          "pypa-u3-l32-c1-q5",
          "foundation",
          "What is 'animation'?",
          [
            ["a", "A single picture"],
            ["b", "A sequence of images shown quickly to look like movement"],
            ["c", "A type of music"],
            ["d", "A sculpture"],
          ],
          "b",
          [
            [
              "definition",
              "Animation",
              "Animation shows a sequence of frames quickly so they appear to move.",
            ],
          ],
          [["Animation = frames in sequence = apparent motion.", 1, "B"]],
          "**(b)** A sequence of images shown quickly to look like movement",
          ["Thinking animation is a single image."],
        ),
        mcqQ(
          "pypa-u3-l32-c1-q6",
          "foundation",
          "Which digital feature helps an artist undo a mistake?",
          [
            ["a", "The undo button"],
            ["b", "The print button"],
            ["c", "The zoom tool only"],
            ["d", "The save button only"],
          ],
          "a",
          [
            [
              "technique",
              "Digital tools",
              "Undo reverses the last action, making experimentation safer.",
            ],
          ],
          [
            [
              "Undo reverses mistakes; printing and saving serve other purposes.",
              1,
              "B",
            ],
          ],
          "**(a)** The undo button",
          ["Not knowing basic digital tool features."],
        ),
        mcqQ(
          "pypa-u3-l32-c1-q7",
          "core",
          "Why is planning still important in digital art?",
          [
            ["a", "Digital tools replace all planning"],
            [
              "b",
              "Tools help create, but ideas and message still need planning",
            ],
            ["c", "Planning is only for traditional art"],
            ["d", "Digital art cannot have a message"],
          ],
          "b",
          [
            [
              "principle",
              "Planning",
              "Digital tools support creation but do not replace artistic intention.",
            ],
          ],
          [
            [
              "Planning guides tool choice and message; tools alone do not create meaning.",
              1,
              "B",
            ],
          ],
          "**(b)** Tools help create, but ideas and message still need planning",
          ["Thinking software replaces creativity."],
        ),
        mcqQ(
          "pypa-u3-l32-c1-q8",
          "core",
          "What is a 'layer' in digital art?",
          [
            ["a", "A type of brush"],
            ["b", "A separate level you can edit without affecting others"],
            ["c", "The final print"],
            ["d", "A colour filter"],
          ],
          "b",
          [
            [
              "definition",
              "Layer",
              "Layers stack separate elements so each can be edited independently.",
            ],
          ],
          [
            [
              "Layers let artists edit parts separately; filters and brushes are different tools.",
              1,
              "B",
            ],
          ],
          "**(b)** A separate level you can edit without affecting others",
          ["Confusing layers with brushes or filters."],
        ),
        mcqQ(
          "pypa-u3-l32-c1-q9",
          "challenge",
          "Why might an artist sketch a storyboard before animating digitally?",
          [
            ["a", "Sketches are required by law"],
            ["b", "To plan the sequence and story before using digital tools"],
            ["c", "To avoid using the computer"],
            ["d", "Because digital tools cannot animate"],
          ],
          "b",
          [
            [
              "technique",
              "Storyboarding",
              "A storyboard plans frames and story before production, saving time and mistakes.",
            ],
          ],
          [
            [
              "Planning the sequence first makes animation clearer and more efficient.",
              1,
              "B",
            ],
          ],
          "**(b)** To plan the sequence and story before using digital tools",
          ["Thinking digital tools remove the need to plan."],
        ),
        {
          id: "pypa-u3-l32-c1-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "An animation shows 4 frames every second. (a) How many frames are shown in 3 seconds? (b) How many seconds are needed to show 20 frames?",
          response: {
            type: "numeric",
            parts: [
              { label: "Frames in 3 seconds", answer: 12 },
              { label: "Seconds for 20 frames", answer: 5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Frame rate",
                statement:
                  "Frames per second times seconds gives total frames; frames divided by rate gives seconds.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Multiply 4 frames per second by 3 seconds to get 12 frames.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Divide 20 frames by 4 per second to get 5 seconds.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 12 (b) 5 seconds",
            commonErrors: [
              "Dividing instead of multiplying for part (a).",
              "Forgetting the rate is 4 per second.",
            ],
          },
        },
        openQ(
          "pypa-u3-l32-c1-q11",
          "core",
          2,
          "Name two digital tools and one thing each can do for an artist.",
          [
            [
              "technique",
              "Digital tools",
              "Tools include drawing apps, photo editors, animation software and layers.",
            ],
          ],
          [
            ["Name one tool such as a drawing app and what it does.", 1, "M"],
            [
              "Name a second tool or technique such as layers or filters.",
              1,
              "A",
            ],
          ],
          "Examples: drawing app for sketching; photo editor for cropping; animation tool for frames; layers for editing.",
          {
            commonErrors: [
              "Only naming tools without functions.",
              "Naming only one tool.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l32-c1-q12",
          "core",
          2,
          "Describe why you might sketch your idea first even when using digital tools.",
          [
            [
              "principle",
              "Planning first",
              "A quick sketch plans composition and ideas before digital work begins.",
            ],
          ],
          [
            ["Name one reason such as planning the composition.", 1, "M"],
            [
              "Explain it saves time or mistakes, e.g. trying ideas quickly.",
              1,
              "A",
            ],
          ],
          "Sketching first lets you test ideas quickly and plan layout before committing digitally.",
          {
            commonErrors: [
              "Thinking digital tools remove planning.",
              "Only naming a reason without explanation.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l32-c1-q13",
          "challenge",
          3,
          "Explain how layers help digital artists experiment.",
          [
            [
              "principle",
              "Layers",
              "Layers separate elements so artists can try changes without ruining the whole image.",
            ],
          ],
          [
            ["Layers keep elements separate and editable.", 1, "M"],
            ["Artists can hide, move or erase one layer safely.", 1, "M"],
            ["Conclude layers support experimentation and revision.", 1, "A"],
          ],
          "Layers let artists experiment safely — try changes on one layer without affecting others.",
          {
            commonErrors: [
              "Thinking layers are only for organisation.",
              "Ignoring the undo/edit benefits.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l32-c1-q14",
          "challenge",
          3,
          "Compare making art on paper versus digitally. Name two advantages of digital art.",
          [
            [
              "comparison",
              "Paper vs digital",
              "Digital offers undo, layers, easy copying and quick sharing.",
            ],
          ],
          [
            ["Name one digital advantage such as undo or layers.", 1, "M"],
            ["Name a second such as easy editing or sharing.", 1, "M"],
            ["Acknowledge paper has its own strengths, e.g. texture.", 1, "A"],
          ],
          "Digital advantages: undo, layers, easy editing, quick sharing; paper offers tactile texture.",
          {
            commonErrors: [
              "Claiming digital is always better.",
              "Naming only one advantage.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l32-c1-q15",
          "challenge",
          6,
          "Plan a 4-frame animation about a kite flying in the wind.",
          [
            [
              "skill",
              "Animation planning",
              "Frames should show clear progression of the kite's movement.",
            ],
            [
              "context",
              "Kite flying",
              "Each frame should show the kite rising, tilting or flying.",
            ],
          ],
          [
            ["a", "Describe frame 1.", 1, "M"],
            [
              "a",
              "Example: kite on the ground, string held by a child.",
              1,
              "A",
            ],
            ["b", "Describe frames 2 and 3.", 1, "M"],
            ["b", "Example: kite rises, then tilts in the wind.", 1, "R"],
            ["c", "Describe frame 4 and explain the story.", 1, "M"],
            [
              "c",
              "Example: kite flies high; sequence shows it taking off.",
              1,
              "A",
            ],
          ],
          "(a) Kite on ground. (b) Rises, tilts. (c) Flies high — shows takeoff.",
          {
            parts: [
              { label: "a", prompt: "Describe frame 1.", marks: 2 },
              { label: "b", prompt: "Describe frames 2-3.", marks: 2 },
              { label: "c", prompt: "Describe frame 4 and story.", marks: 2 },
            ],
            commonErrors: ["No clear progression.", "Frames too similar."],
          },
        ),
        mcqQ(
          "pypa-u3-l32-c1-q16",
          "challenge",
          "What is the best first step for a digital art project?",
          [
            ["a", "Start adding effects immediately"],
            ["b", "Decide the message and audience, then sketch the idea"],
            ["c", "Print the final image first"],
            ["d", "Copy another artist's work"],
          ],
          "b",
          [
            [
              "principle",
              "Planning",
              "Deciding message and audience guides all tool choices.",
            ],
          ],
          [
            [
              "Planning message and audience first leads to purposeful digital art.",
              1,
              "B",
            ],
          ],
          "**(b)** Decide the message and audience, then sketch the idea",
          ["Starting tools before ideas."],
        ),
      ],
    },
    {
      id: "pypa-u3-media-ethics",
      title: "Media messages and ethics",
      skill:
        "Analyse how media images and videos construct messages and make ethical choices when creating or sharing digital art.",
      lesson: {
        sections: [
          {
            heading: "Media shapes what we see",
            body: "Photos, videos and edits can change how people, places and events appear. Camera angles, filters and captions can emphasise or hide details. Viewers should ask: What is shown? What is left out? Who benefits?",
          },
          {
            heading: "Ethical digital art",
            body: "Creators should use permission, avoid misleading edits and respect privacy. Sharing art about others requires consent. Digital art can inform, persuade or entertain, so creators have responsibility for how messages affect audiences.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypa-u3-l32-c2-q1",
          "foundation",
          "Why might a photo be edited before sharing?",
          [
            ["a", "To improve clarity or creativity"],
            ["b", "To hide important truth"],
            ["c", "To make everyone look perfect"],
            ["d", "To change facts without telling viewers"],
          ],
          "a",
          [
            [
              "context",
              "Media ethics",
              "Editing can be creative, but hiding facts or misleading viewers is unethical.",
            ],
          ],
          [
            [
              "Editing for clarity or art is acceptable; misleading edits are not.",
              1,
              "B",
            ],
          ],
          "**(a)** To improve clarity or creativity",
          ["Thinking all editing is unethical or all editing is fine."],
        ),
        openQ(
          "pypa-u3-l32-c2-q2",
          "core",
          2,
          "Name two questions to ask when analysing a media image.",
          [
            [
              "skill",
              "Media analysis",
              "Ask what is shown, what is left out and who created it.",
            ],
          ],
          [
            ["Ask what the image shows or emphasises.", 1, "M"],
            ["Ask what is left out or who benefits.", 1, "A"],
          ],
          "Examples: 'What is shown?', 'What is missing?', 'Who made this?', 'What message does it send?'",
          {
            commonErrors: [
              "Only asking if you like it.",
              "Ignoring omissions or bias.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l32-c2-q3",
          "challenge",
          3,
          "Explain how a misleading edit can harm viewers or subjects.",
          [
            [
              "principle",
              "Misinformation",
              "False or distorted images can mislead and damage reputations.",
            ],
          ],
          [
            ["It can make people believe false information.", 1, "M"],
            ["It can harm the reputation or dignity of people shown.", 1, "M"],
            ["Conclude that creators must avoid misleading edits.", 1, "A"],
          ],
          "Misleading edits can spread false ideas and harm people, so creators must be honest.",
          {
            commonErrors: [
              "Saying edits are harmless.",
              "Ignoring subject impact.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l32-c2-q4",
          "challenge",
          6,
          "A class wants to post a video about a local event.",
          [
            [
              "context",
              "Media project ethics",
              "The video should be accurate, respectful and permission-based.",
            ],
            [
              "skill",
              "Ethical creation",
              "Plan consent, accuracy and audience impact.",
            ],
          ],
          [
            ["a", "Name two things to check before posting.", 1, "M"],
            [
              "a",
              "Examples: permission from people filmed, accurate captions/facts.",
              1,
              "A",
            ],
            ["b", "Explain why editing must not mislead viewers.", 1, "M"],
            [
              "b",
              "Misleading edits can distort the event and harm trust.",
              1,
              "R",
            ],
            ["c", "Suggest one way to make the video more respectful.", 1, "M"],
            [
              "c",
              "Example: ask participants to review or avoid showing private moments.",
              1,
              "A",
            ],
          ],
          "(a) Permission, accuracy. (b) Misleading edits distort truth. (c) Review with participants or avoid private moments.",
          {
            parts: [
              { label: "a", prompt: "Name two checks.", marks: 2 },
              { label: "b", prompt: "Explain misleading risk.", marks: 2 },
              { label: "c", prompt: "Suggest respectful action.", marks: 2 },
            ],
            commonErrors: [
              "Posting without consent.",
              "Editing to change facts.",
            ],
          },
        ),
        mcqQ(
          "pypa-u3-l32-c2-q5",
          "foundation",
          "What does 'permission' mean in media?",
          [
            ["a", "The right to do anything"],
            [
              "b",
              "Agreement from someone before using their image, work or story",
            ],
            ["c", "A type of filter"],
            ["d", "A copyright law only"],
          ],
          "b",
          [
            [
              "definition",
              "Permission",
              "Permission is consent given before using someone's image, work or story.",
            ],
          ],
          [["Permission = consent; it is not automatic rights.", 1, "B"]],
          "**(b)** Agreement from someone before using their image, work or story",
          ["Thinking anyone's image can be used freely."],
        ),
        mcqQ(
          "pypa-u3-l32-c2-q6",
          "foundation",
          "Which photo edit is ethical?",
          [
            ["a", "Brightening a photo while keeping it accurate"],
            ["b", "Removing a person to change the story"],
            ["c", "Adding fake objects to mislead"],
            ["d", "Changing facts without telling viewers"],
          ],
          "a",
          [
            [
              "principle",
              "Ethical editing",
              "Edits that improve clarity or creativity while staying accurate are ethical.",
            ],
          ],
          [
            [
              "Brightening for clarity is fine; misleading edits are not.",
              1,
              "B",
            ],
          ],
          "**(a)** Brightening a photo while keeping it accurate",
          ["Thinking all edits are wrong or all edits are fine."],
        ),
        mcqQ(
          "pypa-u3-l32-c2-q7",
          "core",
          "What is 'misinformation'?",
          [
            ["a", "Any shared photo"],
            ["b", "False or misleading information spread to people"],
            ["c", "A type of art style"],
            ["d", "A caption only"],
          ],
          "b",
          [
            [
              "definition",
              "Misinformation",
              "Misinformation is false or distorted content that misleads viewers.",
            ],
          ],
          [["Misinformation misleads; accurate information informs.", 1, "B"]],
          "**(b)** False or misleading information spread to people",
          ["Confusing all media with misinformation."],
        ),
        mcqQ(
          "pypa-u3-l32-c2-q8",
          "core",
          "Why ask 'what is left out?' when analysing a media image?",
          [
            ["a", "To find more colours"],
            [
              "b",
              "Because omissions can hide important context or bias the message",
            ],
            ["c", "To count objects only"],
            ["d", "It does not matter"],
          ],
          "b",
          [
            [
              "skill",
              "Media analysis",
              "What is excluded shapes meaning just as much as what is shown.",
            ],
          ],
          [["Omissions can hide context and bias the message.", 1, "B"]],
          "**(b)** Because omissions can hide important context or bias the message",
          ["Analysing only what is visible, not what is missing."],
        ),
        mcqQ(
          "pypa-u3-l32-c2-q9",
          "challenge",
          "How can a heavily filtered selfie become misleading?",
          [
            ["a", "It always looks better"],
            [
              "b",
              "It presents an unrealistic version as real, which can distort expectations",
            ],
            ["c", "It cannot mislead"],
            ["d", "Filters only affect colour"],
          ],
          "b",
          [
            [
              "principle",
              "Media realism",
              "Heavy editing can make unrealistic images seem real and normal.",
            ],
          ],
          [
            [
              "Extreme filters can distort reality and set false expectations.",
              1,
              "B",
            ],
          ],
          "**(b)** It presents an unrealistic version as real, which can distort expectations",
          ["Thinking filters are harmless decoration."],
        ),
        {
          id: "pypa-u3-l32-c2-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A poster campaign reaches 3 classes with 20 students in each class. (a) How many classes are reached? (b) How many students are reached in total?",
          response: {
            type: "numeric",
            parts: [
              { label: "Classes", answer: 3 },
              { label: "Total students", answer: 60 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Audience size",
                statement:
                  "Total audience = number of groups x size of each group.",
              },
            ],
            steps: [
              {
                reasoning: "Read the number of classes: 3.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Multiply 3 classes by 20 students to get 60 students.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 3 (b) 60",
            commonErrors: [
              "Adding 3 + 20 instead of multiplying.",
              "Forgetting all classes are equal size.",
            ],
          },
        },
        openQ(
          "pypa-u3-l32-c2-q11",
          "core",
          2,
          "Name two ethical rules for sharing digital art or media.",
          [
            [
              "principle",
              "Digital ethics",
              "Share only with permission, keep it accurate and respect privacy.",
            ],
          ],
          [
            ["Name one rule such as ask permission.", 1, "M"],
            [
              "Name a second such as check accuracy or avoid misleading edits.",
              1,
              "A",
            ],
          ],
          "Examples: ask permission, verify facts, avoid misleading edits, respect privacy, credit creators.",
          {
            commonErrors: [
              "Only naming one rule.",
              "Rules unrelated to ethics.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l32-c2-q12",
          "core",
          2,
          "Describe how you would check facts before posting a news-style video.",
          [
            [
              "skill",
              "Fact-checking",
              "Verify information with reliable sources before sharing.",
            ],
          ],
          [
            [
              "Name one check such as comparing with a reliable source.",
              1,
              "M",
            ],
            [
              "Name a second such as asking the people involved or waiting to confirm.",
              1,
              "A",
            ],
          ],
          "Example: check facts with a trusted source, ask interviewees to confirm, avoid posting rumours.",
          {
            commonErrors: [
              "Sharing without checking.",
              "Only checking once without sources.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l32-c2-q13",
          "challenge",
          3,
          "Explain why creators are responsible for the messages their media sends.",
          [
            [
              "principle",
              "Creator responsibility",
              "Media shapes what audiences believe and feel; creators influence that.",
            ],
          ],
          [
            ["Media can inform, persuade or mislead audiences.", 1, "M"],
            ["Creators choose what to show, edit and share.", 1, "M"],
            [
              "Conclude creators must use that power honestly and respectfully.",
              1,
              "A",
            ],
          ],
          "Creators shape what audiences see and believe, so they must create honestly and respectfully.",
          {
            commonErrors: [
              "Thinking creators have no influence.",
              "Ignoring audience impact.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l32-c2-q14",
          "challenge",
          3,
          "Compare honest editing and misleading editing with an example of each.",
          [
            [
              "comparison",
              "Honest vs misleading edits",
              "Honest edits improve clarity; misleading edits distort facts.",
            ],
          ],
          [
            ["Honest edit example: cropping to focus or brightening.", 1, "M"],
            [
              "Misleading edit example: removing context or adding fake details.",
              1,
              "M",
            ],
            [
              "Conclude intent and accuracy determine whether an edit is ethical.",
              1,
              "A",
            ],
          ],
          "Honest edits clarify; misleading edits distort — intent and accuracy decide ethics.",
          {
            commonErrors: [
              "Thinking all edits are equal.",
              "No concrete examples.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l32-c2-q15",
          "challenge",
          6,
          "Evaluate whether it is right to post a photo of a friend without asking first.",
          [
            [
              "context",
              "Media ethics decision",
              "Posting someone's image affects their privacy and reputation.",
            ],
            [
              "skill",
              "Ethical decision-making",
              "Consider permission, respect and consequences.",
            ],
          ],
          [
            ["a", "Name one reason permission matters.", 1, "M"],
            ["a", "Example: it respects their privacy and choice.", 1, "A"],
            ["b", "Name one possible harm of posting without asking.", 1, "M"],
            [
              "b",
              "Example: embarrassment or damage to reputation/trust.",
              1,
              "R",
            ],
            ["c", "Suggest the best action.", 1, "M"],
            [
              "c",
              "Example: ask them first or let them approve the photo.",
              1,
              "A",
            ],
          ],
          "(a) Privacy and choice. (b) Embarrassment or trust damage. (c) Ask first.",
          {
            parts: [
              { label: "a", prompt: "Reason permission matters.", marks: 2 },
              { label: "b", prompt: "Name one harm.", marks: 2 },
              { label: "c", prompt: "Suggest best action.", marks: 2 },
            ],
            commonErrors: [
              "Posting without considering impact.",
              "No respectful alternative.",
            ],
          },
        ),
        mcqQ(
          "pypa-u3-l32-c2-q16",
          "challenge",
          "What is the most respectful action before using someone's photo in your art project?",
          [
            ["a", "Use it and hide who it is"],
            ["b", "Ask their permission first"],
            ["c", "Use only part of the photo"],
            ["d", "Post it quickly before they see"],
          ],
          "b",
          [
            [
              "principle",
              "Permission",
              "Consent must come before using someone's image or likeness.",
            ],
          ],
          [
            [
              "Asking permission respects the person's rights regardless of how the image is used.",
              1,
              "B",
            ],
          ],
          "**(b)** Ask their permission first",
          ["Thinking cropping or speed removes the need for consent."],
        ),
      ],
    },
  ],
};
