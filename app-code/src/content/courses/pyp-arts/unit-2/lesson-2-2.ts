import type { Lesson } from "../../../types.ts";
import { mcqQ, openQ } from "../helpers.ts";

export const lesson22: Lesson = {
  id: "pypa-u2-lesson-2-2",
  code: "2-2",
  title: "Responding to Music, Drama and Media",
  goal: "I CAN respond respectfully to performances and media by describing what I notice, feel and wonder.",
  standards: [
    "PYP Arts: Responding",
    "PYP Arts: Music",
    "PYP Arts: Drama",
    "PYP Arts: Media",
    "PYP transdisciplinary theme: How We Express Ourselves",
  ],
  vocabulary: [
    {
      term: "Response",
      definition: "A reaction or feedback to an artwork or performance.",
    },
    {
      term: "Audience",
      definition: "The people who watch, listen to or experience an artwork.",
    },
    {
      term: "Performance",
      definition: "A live or recorded presentation of music, drama or dance.",
    },
    {
      term: "Media",
      definition:
        "Ways of communicating through images, sound, text or digital tools.",
    },
    {
      term: "Feedback",
      definition:
        "Comments that help someone understand how their work was received.",
    },
    {
      term: "Wonder",
      definition:
        "A question or curiosity about an artwork rather than a judgement.",
    },
  ],
  concepts: [
    {
      id: "pypa-u2-performance-response",
      title: "Responding to performances",
      skill:
        "Describe performances using observations, feelings and questions while showing respect for performers.",
      lesson: {
        sections: [
          {
            heading: "Respond, don't just judge",
            body: "A useful response says what you noticed, what you felt and what you wonder. 'I noticed the quiet ending made me feel calm' is stronger than 'I liked it.' Responses help performers grow and help audiences understand art.",
          },
          {
            heading: "Respect the performance",
            body: "Performers may be nervous, so responses should be kind and specific. We can say what worked and what could improve without mocking. Respectful feedback supports confidence and learning.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypa-u2-l22-c1-q1",
          "foundation",
          "Which is a respectful response to a performance?",
          [
            ["a", "That was boring"],
            ["b", "I noticed the slow ending made me feel calm"],
            ["c", "The performers were bad"],
            ["d", "I did not understand anything"],
          ],
          "b",
          [
            [
              "technique",
              "Respectful response",
              "Good responses describe observations and feelings respectfully.",
            ],
          ],
          [
            [
              "Describing what was noticed and felt is respectful and useful.",
              1,
              "B",
            ],
          ],
          "**(b)** I noticed the slow ending made me feel calm",
          ["Giving judgement without observation or kindness."],
        ),
        openQ(
          "pypa-u2-l22-c1-q2",
          "core",
          2,
          "Name two parts of a useful performance response.",
          [
            [
              "technique",
              "Response structure",
              "Responses include observations, feelings and questions.",
            ],
          ],
          [
            ["Name one part such as observation or feeling.", 1, "M"],
            ["Name a second part such as wonder or suggestion.", 1, "A"],
          ],
          "Examples: 'I noticed...', 'I felt...', 'I wonder...', 'Next time...'.",
          {
            commonErrors: [
              "Only saying like/dislike.",
              "Naming one part only.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l22-c1-q3",
          "challenge",
          3,
          "Explain why specific feedback helps performers more than general comments.",
          [
            [
              "principle",
              "Feedback quality",
              "Specific feedback identifies what worked and what to adjust.",
            ],
          ],
          [
            ["General comments do not show what to keep or change.", 1, "M"],
            [
              "Specific comments link to elements such as voice, timing or expression.",
              1,
              "M",
            ],
            ["Conclude that specific feedback supports improvement.", 1, "A"],
          ],
          "Specific feedback tells performers exactly what worked and what to improve, guiding practice.",
          {
            commonErrors: [
              "Saying all feedback is equally useful.",
              "Giving criticism without specifics.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l22-c1-q4",
          "challenge",
          6,
          "Respond to this performance description: a class play ends quietly after a loud argument.",
          [
            [
              "context",
              "Performance response",
              "Describe observations, feelings and wonder.",
            ],
            [
              "skill",
              "Constructive feedback",
              "Responses should be kind, specific and useful.",
            ],
          ],
          [
            ["a", "Name one observation.", 1, "M"],
            [
              "a",
              "Example: the contrast between loud argument and quiet ending.",
              1,
              "A",
            ],
            ["b", "Name one feeling or effect it created.", 1, "M"],
            [
              "b",
              "Example: calm, tension or sadness after the argument.",
              1,
              "R",
            ],
            ["c", "Ask one wonder or suggest one improvement.", 1, "M"],
            [
              "c",
              "Example: 'I wonder if the actors could show fear more clearly?'",
              1,
              "A",
            ],
          ],
          "(a) Loud-to-quiet contrast. (b) Calm/tension. (c) Wonder about clearer fear or suggest improvement.",
          {
            parts: [
              { label: "a", prompt: "Give one observation.", marks: 2 },
              { label: "b", prompt: "Give one feeling/effect.", marks: 2 },
              {
                label: "c",
                prompt: "Ask a wonder or suggest improvement.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Only 'good' or 'bad'.",
              "No connection to performance details.",
            ],
          },
        ),
        mcqQ(
          "pypa-u2-l22-c1-q5",
          "foundation",
          "What makes a useful response to a performance?",
          [
            ["a", "Saying only 'good' or 'bad'"],
            ["b", "Describing what you noticed, felt and wondered"],
            ["c", "Ignoring the performers"],
            ["d", "Only talking about costumes"],
          ],
          "b",
          [
            [
              "technique",
              "Response structure",
              "Useful responses include observations, feelings and questions.",
            ],
          ],
          [
            [
              "Noticing, feeling and wondering gives a fuller, more useful response.",
              1,
              "B",
            ],
          ],
          "**(b)** Describing what you noticed, felt and wondered",
          ["Giving only a judgement without details."],
        ),
        mcqQ(
          "pypa-u2-l22-c1-q6",
          "foundation",
          "Which is an unhelpful response to a class play?",
          [
            ["a", "I noticed the actors forgot a line"],
            ["b", "The loud ending made me feel surprised"],
            ["c", "It was boring, nothing happened"],
            ["d", "I wonder why the character left"],
          ],
          "c",
          [
            [
              "technique",
              "Respectful response",
              "Unhelpful responses are vague, rude or give no useful information.",
            ],
          ],
          [
            [
              "'Boring' gives no observation or feeling detail; the others are specific.",
              1,
              "B",
            ],
          ],
          "**(c)** It was boring, nothing happened",
          ["Confusing vague criticism with useful feedback."],
        ),
        mcqQ(
          "pypa-u2-l22-c1-q7",
          "core",
          "Why should feedback to performers be kind?",
          [
            ["a", "Performers are never nervous"],
            [
              "b",
              "Performers may be nervous and kind feedback helps them learn",
            ],
            ["c", "Kindness hides mistakes"],
            ["d", "Rules require it"],
          ],
          "b",
          [
            [
              "principle",
              "Respectful feedback",
              "Kind, specific feedback supports confidence and growth.",
            ],
          ],
          [
            [
              "Performers may be nervous; kindness plus specifics helps them improve.",
              1,
              "B",
            ],
          ],
          "**(b)** Performers may be nervous and kind feedback helps them learn",
          ["Thinking harshness motivates better."],
        ),
        mcqQ(
          "pypa-u2-l22-c1-q8",
          "core",
          "What does 'wonder' mean in a response to art or performance?",
          [
            ["a", "Thinking the work is wonderful"],
            ["b", "A question or curiosity about the work"],
            ["c", "Being amazed only"],
            ["d", "A type of applause"],
          ],
          "b",
          [
            [
              "definition",
              "Wonder",
              "Wonder is a question or curiosity about an artwork rather than a judgement.",
            ],
          ],
          [["Wonder means asking questions like 'I wonder why...?'.", 1, "B"]],
          "**(b)** A question or curiosity about the work",
          ["Confusing wonder with simple praise."],
        ),
        mcqQ(
          "pypa-u2-l22-c1-q9",
          "challenge",
          "Why is specific feedback better than saying only 'good job'?",
          [
            ["a", "It takes longer to write"],
            ["b", "It tells the performer what to keep and what to change"],
            ["c", "It sounds more formal"],
            ["d", "It avoids honesty"],
          ],
          "b",
          [
            [
              "principle",
              "Feedback quality",
              "Specific feedback links comments to elements like voice, timing or expression.",
            ],
          ],
          [
            [
              "Specifics guide improvement; 'good job' gives no direction.",
              1,
              "B",
            ],
          ],
          "**(b)** It tells the performer what to keep and what to change",
          ["Thinking all feedback is equally useful."],
        ),
        {
          id: "pypa-u2-l22-c1-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A school play has 3 acts, and each act lasts 5 minutes. (a) How many acts are there? (b) How long is the whole play?",
          response: {
            type: "numeric",
            parts: [
              { label: "Acts", answer: 3 },
              { label: "Total minutes", answer: 15, unit: "min" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Timing a performance",
                statement:
                  "Total time = number of parts x length of each part.",
              },
            ],
            steps: [
              {
                reasoning: "Read the number of acts given: 3.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Multiply 3 acts by 5 minutes to get 15 minutes.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 3 (b) 15 minutes",
            commonErrors: [
              "Adding 5 + 3 instead of multiplying.",
              "Misreading the length per act.",
            ],
          },
        },
        openQ(
          "pypa-u2-l22-c1-q11",
          "core",
          2,
          "Name two things to include when giving feedback on a class play.",
          [
            [
              "technique",
              "Feedback structure",
              "Feedback should name observations, feelings and suggestions.",
            ],
          ],
          [
            [
              "Name one element such as an observation about acting or lines.",
              1,
              "M",
            ],
            [
              "Name a second such as a feeling it created or a suggestion.",
              1,
              "A",
            ],
          ],
          "Examples: 'The arguing scene was clear'; 'I felt tense'; 'Try speaking louder in scene 2.'",
          {
            commonErrors: [
              "Only saying 'good' or 'bad'.",
              "Naming only one element.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l22-c1-q12",
          "core",
          2,
          "Describe how you would respond respectfully if a classmate's performance had mistakes.",
          [
            [
              "principle",
              "Respectful response",
              "Focus on what can improve, stay kind and specific.",
            ],
          ],
          [
            [
              "Name one kind approach such as starting with a strength.",
              1,
              "M",
            ],
            ["Give a specific, gentle suggestion for improvement.", 1, "A"],
          ],
          "Example: 'Your character was funny; maybe slow down at the end so we can hear you.'",
          {
            commonErrors: [
              "Mocking or being harsh.",
              "Only criticising without kindness.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l22-c1-q13",
          "challenge",
          3,
          "Explain how feedback helps a performer improve.",
          [
            [
              "principle",
              "Feedback and growth",
              "Feedback tells performers what worked and what to adjust.",
            ],
          ],
          [
            ["Feedback identifies strengths to keep.", 1, "M"],
            ["It points to specific changes for next time.", 1, "M"],
            ["Conclude that acting on feedback improves performances.", 1, "A"],
          ],
          "Feedback guides practice by showing what to keep and what to adjust, leading to better performances.",
          {
            commonErrors: [
              "Thinking feedback is only criticism.",
              "Ignoring how feedback guides practice.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l22-c1-q14",
          "challenge",
          3,
          "Compare clapping after every performance versus writing thoughtful feedback. Which helps performers more, and why?",
          [
            [
              "comparison",
              "Applause vs feedback",
              "Applause shows support; written feedback guides improvement.",
            ],
          ],
          [
            ["Clapping is kind but gives little information.", 1, "M"],
            ["Written feedback is specific and helps performers grow.", 1, "M"],
            [
              "Conclude feedback helps more for learning, though both can be kind.",
              1,
              "A",
            ],
          ],
          "Feedback helps more because it guides improvement; applause supports but does not teach.",
          {
            commonErrors: [
              "Dismissing applause entirely.",
              "Thinking kind words and useful feedback are the same.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l22-c1-q15",
          "challenge",
          6,
          "Write feedback for a class song that was performed loudly but some words were missed.",
          [
            [
              "context",
              "Performance feedback",
              "Feedback should balance strengths and improvements kindly.",
            ],
            [
              "skill",
              "Constructive feedback",
              "Link comments to specific musical elements.",
            ],
          ],
          [
            ["a", "Name one strength of the performance.", 1, "M"],
            ["a", "Example: the energy and loudness were exciting.", 1, "A"],
            ["b", "Name one area for improvement.", 1, "M"],
            ["b", "Example: some words were missed near the end.", 1, "R"],
            ["c", "Suggest one specific way to improve.", 1, "M"],
            [
              "c",
              "Example: practise the ending words slowly with the group.",
              1,
              "A",
            ],
          ],
          "(a) Energy and loudness. (b) Missed words. (c) Practise the ending slowly.",
          {
            parts: [
              { label: "a", prompt: "Name one strength.", marks: 2 },
              { label: "b", prompt: "Name one improvement.", marks: 2 },
              {
                label: "c",
                prompt: "Suggest one improvement action.",
                marks: 2,
              },
            ],
            commonErrors: ["Only criticising.", "No specific suggestion."],
          },
        ),
        mcqQ(
          "pypa-u2-l22-c1-q16",
          "challenge",
          "Which piece of feedback is most constructive for a singer?",
          [
            ["a", "You were terrible"],
            [
              "b",
              "The ending was powerful; the middle was too quiet — try singing louder there",
            ],
            ["c", "I did not like it"],
            ["d", "Stop singing"],
          ],
          "b",
          [
            [
              "technique",
              "Constructive feedback",
              "It names what worked and gives a specific, achievable change.",
            ],
          ],
          [["Naming a strength plus a specific fix is constructive.", 1, "B"]],
          "**(b)** The ending was powerful; the middle was too quiet — try singing louder there",
          ["Feedback that only criticises or commands."],
        ),
      ],
    },
    {
      id: "pypa-u2-media-response",
      title: "Media and digital arts",
      skill:
        "Analyse simple media images and identify how digital tools can create, share and reshape art.",
      lesson: {
        sections: [
          {
            heading: "Media is a form of art",
            body: "**Media** includes photographs, videos, animations, digital drawings and websites. Artists use media to tell stories, share ideas and reach audiences quickly. Digital tools can change colours, combine images and add sound.",
          },
          {
            heading: "Think before sharing",
            body: "Digital art can be copied, edited and shared widely. Artists and viewers should consider permission, accuracy and respect. Not everything online is true or made to be shared, so we learn to ask questions before reposting.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypa-u2-l22-c2-q1",
          "foundation",
          "Which is an example of media art?",
          [
            ["a", "A clay sculpture"],
            ["b", "A digital animation"],
            ["c", "A live dance"],
            ["d", "A pencil sketch"],
          ],
          "b",
          [
            [
              "definition",
              "Media",
              "Media art uses digital or electronic tools such as images, video or animation.",
            ],
          ],
          [
            [
              "A digital animation is media; sculpture, dance and pencil sketch are other art forms.",
              1,
              "B",
            ],
          ],
          "**(b)** A digital animation",
          ["Confusing media with traditional art forms."],
        ),
        openQ(
          "pypa-u2-l22-c2-q2",
          "core",
          2,
          "Name two things to consider before sharing an image online.",
          [
            [
              "principle",
              "Digital responsibility",
              "Sharing requires permission, accuracy and respect.",
            ],
          ],
          [
            ["Consider whether you have permission to share.", 1, "M"],
            ["Consider whether the image is accurate and respectful.", 1, "A"],
          ],
          "Examples: ask permission, check facts, avoid mocking, credit the creator.",
          {
            commonErrors: [
              "Sharing without permission.",
              "Ignoring accuracy or respect.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l22-c2-q3",
          "challenge",
          3,
          "Explain how digital tools can change the way art is made and shared.",
          [
            [
              "principle",
              "Digital art",
              "Tools expand creation and distribution but raise questions about originality and permission.",
            ],
          ],
          [
            ["Tools allow editing, layering and quick sharing.", 1, "M"],
            ["They also make copying and misinformation easier.", 1, "M"],
            [
              "Conclude that digital art needs both creativity and responsibility.",
              1,
              "A",
            ],
          ],
          "Digital tools expand possibilities but require attention to permission, accuracy and originality.",
          {
            commonErrors: [
              "Only praising digital tools.",
              "Ignoring ethical issues.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l22-c2-q4",
          "challenge",
          6,
          "A class creates a short video about a community problem.",
          [
            [
              "context",
              "Media project",
              "The video should inform, respect and persuade appropriately.",
            ],
            [
              "skill",
              "Media literacy",
              "Analyse message, audience and ethical choices.",
            ],
          ],
          [
            ["a", "Name two elements the video should include.", 1, "M"],
            [
              "a",
              "Examples: clear message, interviews, footage, respectful tone.",
              1,
              "A",
            ],
            ["b", "Explain why permission matters if filming people.", 1, "M"],
            [
              "b",
              "People have a right to privacy and should agree before being filmed.",
              1,
              "R",
            ],
            ["c", "Suggest one way to check the video is accurate.", 1, "M"],
            [
              "c",
              "Example: verify facts with sources or ask interviewees to review.",
              1,
              "A",
            ],
          ],
          "(a) Message, footage, interviews. (b) Permission protects privacy. (c) Verify facts or review with interviewees.",
          {
            parts: [
              { label: "a", prompt: "Name two elements.", marks: 2 },
              { label: "b", prompt: "Explain permission.", marks: 2 },
              { label: "c", prompt: "Suggest accuracy check.", marks: 2 },
            ],
            commonErrors: [
              "Ignoring privacy.",
              "Presenting unverified claims.",
            ],
          },
        ),
        mcqQ(
          "pypa-u2-l22-c2-q5",
          "foundation",
          "Which of these is an example of media art?",
          [
            ["a", "A clay pot"],
            ["b", "A video animation about recycling"],
            ["c", "A pencil drawing"],
            ["d", "A wooden carving"],
          ],
          "b",
          [
            [
              "definition",
              "Media art",
              "Media art uses digital or electronic tools such as video, animation or digital images.",
            ],
          ],
          [
            [
              "Video animation is media; clay, pencil and carving are traditional art forms.",
              1,
              "B",
            ],
          ],
          "**(b)** A video animation about recycling",
          ["Confusing digital media with traditional materials."],
        ),
        mcqQ(
          "pypa-u2-l22-c2-q6",
          "foundation",
          "What is 'editing' in media art?",
          [
            ["a", "Deleting everything"],
            ["b", "Changing an image, video or sound to improve or alter it"],
            ["c", "Printing a photo"],
            ["d", "Watching a video once"],
          ],
          "b",
          [
            [
              "definition",
              "Editing",
              "Editing means changing media to improve, correct or alter its message.",
            ],
          ],
          [
            [
              "Editing changes media content; it is not just deleting or printing.",
              1,
              "B",
            ],
          ],
          "**(b)** Changing an image, video or sound to improve or alter it",
          ["Thinking editing only means deleting."],
        ),
        mcqQ(
          "pypa-u2-l22-c2-q7",
          "core",
          "Why should you ask permission before posting a friend's photo online?",
          [
            ["a", "To make the photo clearer"],
            ["b", "To respect their privacy and ownership"],
            ["c", "Because photos are always private"],
            ["d", "To avoid liking the photo"],
          ],
          "b",
          [
            [
              "principle",
              "Digital responsibility",
              "Sharing someone's image requires permission and respect.",
            ],
          ],
          [
            [
              "Permission respects privacy and the person's right to choose.",
              1,
              "B",
            ],
          ],
          "**(b)** To respect their privacy and ownership",
          ["Thinking posting is always harmless."],
        ),
        mcqQ(
          "pypa-u2-l22-c2-q8",
          "core",
          "What is an 'audience' in media?",
          [
            ["a", "The person who made the video"],
            ["b", "The people who see or hear the media message"],
            ["c", "The camera used"],
            ["d", "The editing software"],
          ],
          "b",
          [
            [
              "definition",
              "Audience",
              "The audience is everyone who experiences the media message.",
            ],
          ],
          [["Audience = viewers/listeners; creator is separate.", 1, "B"]],
          "**(b)** The people who see or hear the media message",
          ["Confusing creator with audience."],
        ),
        mcqQ(
          "pypa-u2-l22-c2-q9",
          "challenge",
          "How can a caption change the meaning of an image?",
          [
            ["a", "It cannot change meaning"],
            ["b", "It can guide interpretation by adding context or a message"],
            ["c", "It only adds decoration"],
            ["d", "It hides the image"],
          ],
          "b",
          [
            [
              "principle",
              "Media messages",
              "Text and captions shape how viewers interpret images.",
            ],
          ],
          [
            [
              "A caption can frame the image as serious, funny or misleading.",
              1,
              "B",
            ],
          ],
          "**(b)** It can guide interpretation by adding context or a message",
          ["Thinking images speak for themselves without text."],
        ),
        {
          id: "pypa-u2-l22-c2-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A class video is 2 minutes long and has 4 scenes of equal length. (a) How many scenes are there? (b) How many seconds long is each scene?",
          response: {
            type: "numeric",
            parts: [
              { label: "Scenes", answer: 4 },
              { label: "Seconds per scene", answer: 30 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Dividing time",
                statement:
                  "When total time is split equally, each part gets total divided by number of parts.",
              },
            ],
            steps: [
              {
                reasoning: "Read the number of scenes given: 4.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Convert 2 minutes to 120 seconds, then divide by 4 scenes to get 30 seconds.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 4 (b) 30 seconds",
            commonErrors: [
              "Forgetting to convert minutes to seconds.",
              "Dividing 2 by 4 without converting.",
            ],
          },
        },
        openQ(
          "pypa-u2-l22-c2-q11",
          "core",
          2,
          "Name two things to consider before sharing digital art or photos online.",
          [
            [
              "principle",
              "Digital responsibility",
              "Sharing requires permission, accuracy and respect for others.",
            ],
          ],
          [
            ["Name one consideration such as asking permission.", 1, "M"],
            [
              "Name a second such as checking accuracy or being respectful.",
              1,
              "A",
            ],
          ],
          "Examples: ask permission, check the image is accurate, avoid mocking, credit the creator.",
          {
            commonErrors: [
              "Only naming one consideration.",
              "Ignoring permission or accuracy.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l22-c2-q12",
          "core",
          2,
          "Describe how filters can change the mood of a photo.",
          [
            [
              "technique",
              "Photo filters",
              "Filters adjust colour, brightness and effects to create different feelings.",
            ],
          ],
          [
            ["Name one filter effect such as warm colours or blur.", 1, "M"],
            [
              "Explain the mood it creates, e.g. warm = cosy, dark = mysterious.",
              1,
              "A",
            ],
          ],
          "Example: a warm orange filter makes a scene feel cosy; a blue filter makes it feel cold or sad.",
          {
            commonErrors: [
              "Naming filters without mood effect.",
              "Thinking filters only change technical quality.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l22-c2-q13",
          "challenge",
          3,
          "Explain why digital art still needs artistic skill.",
          [
            [
              "principle",
              "Digital art skill",
              "Tools help create, but ideas, composition and technique still matter.",
            ],
          ],
          [
            ["Digital tools can add effects but cannot replace ideas.", 1, "M"],
            [
              "Composition, colour choices and storytelling still need skill.",
              1,
              "M",
            ],
            [
              "Conclude that tools support but do not replace artistry.",
              1,
              "A",
            ],
          ],
          "Digital tools expand possibilities but artistic decisions — composition, colour, message — still require skill.",
          {
            commonErrors: [
              "Thinking software makes anyone an artist.",
              "Ignoring creative decisions.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l22-c2-q14",
          "challenge",
          3,
          "Compare a photograph and a digital drawing. What can each do better?",
          [
            [
              "comparison",
              "Photo vs digital drawing",
              "Photos capture real moments; drawings allow unlimited imagination and editing.",
            ],
          ],
          [
            ["Photos capture real scenes quickly and accurately.", 1, "M"],
            [
              "Digital drawings can imagine anything and be edited endlessly.",
              1,
              "M",
            ],
            ["Conclude each suits different purposes.", 1, "A"],
          ],
          "Photos record reality; digital drawings imagine and edit freely — each fits different purposes.",
          {
            commonErrors: [
              "Saying one is always better.",
              "Ignoring their different strengths.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l22-c2-q15",
          "challenge",
          6,
          "Plan a 30-second digital slideshow about your school for a school event.",
          [
            [
              "context",
              "Media project",
              "The slideshow should inform, engage and respect its audience.",
            ],
            [
              "skill",
              "Media planning",
              "Plan message, images, order and presentation.",
            ],
          ],
          [
            ["a", "State the main message of the slideshow.", 1, "M"],
            [
              "a",
              "Example: 'Our school is a welcoming place to learn.'",
              1,
              "A",
            ],
            ["b", "Describe two types of images you would include.", 1, "M"],
            [
              "b",
              "Examples: classroom photos, artwork, students working.",
              1,
              "R",
            ],
            ["c", "Explain one way to make it engaging for viewers.", 1, "M"],
            [
              "c",
              "Example: add music or short captions to guide the story.",
              1,
              "A",
            ],
          ],
          "(a) Welcoming school message. (b) Classroom photos, artwork. (c) Music or captions.",
          {
            parts: [
              { label: "a", prompt: "State main message.", marks: 2 },
              { label: "b", prompt: "Describe two image types.", marks: 2 },
              { label: "c", prompt: "Suggest engagement method.", marks: 2 },
            ],
            commonErrors: ["No clear message.", "Images without purpose."],
          },
        ),
        mcqQ(
          "pypa-u2-l22-c2-q16",
          "challenge",
          "What is the most ethical way to use someone else's photo in your project?",
          [
            ["a", "Use it without asking"],
            ["b", "Ask their permission and credit them"],
            ["c", "Change it so they cannot be recognised"],
            ["d", "Only use photos of strangers"],
          ],
          "b",
          [
            [
              "principle",
              "Digital responsibility",
              "Using others' images requires permission and respect.",
            ],
          ],
          [
            [
              "Permission and credit respect the person's rights and ownership.",
              1,
              "B",
            ],
          ],
          "**(b)** Ask their permission and credit them",
          ["Thinking editing or anonymity removes the need for permission."],
        ),
      ],
    },
  ],
};
