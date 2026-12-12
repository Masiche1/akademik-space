import type { Lesson } from "../../../types.ts";
import { mcqQ, openQ } from "../helpers.ts";

export const lesson12: Lesson = {
  id: "pypa-u1-lesson-1-2",
  code: "1-2",
  title: "Music: Rhythm, Melody and Dynamics",
  goal: "I CAN identify and use basic music elements such as beat, rhythm, melody, tempo and dynamics in creating and performing.",
  standards: [
    "PYP Arts: Music",
    "PYP Arts: Creating",
    "PYP Arts: Presenting",
    "PYP transdisciplinary theme: How We Express Ourselves",
  ],
  vocabulary: [
    {
      term: "Beat",
      definition: "The steady pulse that gives music a sense of time.",
    },
    {
      term: "Rhythm",
      definition: "The pattern of long and short sounds in music.",
    },
    {
      term: "Melody",
      definition:
        "A sequence of pitches that a listener can follow like a tune.",
    },
    { term: "Tempo", definition: "The speed of the beat in music." },
    { term: "Dynamics", definition: "How loud or soft music is." },
    {
      term: "Timbre",
      definition:
        "The quality or colour of a sound that makes instruments different.",
    },
  ],
  concepts: [
    {
      id: "pypa-u1-music-elements",
      title: "Music elements",
      skill:
        "Identify and describe beat, rhythm, melody, tempo and dynamics in simple music.",
      lesson: {
        sections: [
          {
            heading: "The beat keeps time",
            body: "The **beat** is the steady pulse, like a heartbeat. **Rhythm** is the pattern of sounds around the beat: some sounds are long, some short, some loud, some soft. Clapping or tapping can make rhythm visible.",
          },
          {
            heading: "Melody and expression",
            body: "A **melody** is the tune you can hum. **Tempo** tells whether it is fast or slow; **dynamics** tell whether it is loud or soft. Together, these elements create mood: a slow, soft melody may feel calm, while a fast, loud rhythm may feel exciting.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypa-u1-l12-c1-q1",
          "foundation",
          "Which element is the steady pulse of music?",
          [
            ["a", "Melody"],
            ["b", "Beat"],
            ["c", "Timbre"],
            ["d", "Harmony"],
          ],
          "b",
          [
            [
              "definition",
              "Beat",
              "The beat is the steady pulse that gives music time.",
            ],
          ],
          [
            [
              "Beat is the pulse; melody is the tune, timbre is sound quality, harmony is note combinations.",
              1,
              "B",
            ],
          ],
          "**(b)** Beat",
          ["Confusing beat with melody or timbre."],
        ),
        openQ(
          "pypa-u1-l12-c1-q2",
          "core",
          2,
          "Explain the difference between rhythm and melody.",
          [
            [
              "definition",
              "Rhythm and melody",
              "Rhythm is the pattern in time; melody is the sequence of pitches.",
            ],
          ],
          [
            ["Rhythm concerns long/short sounds and timing.", 1, "M"],
            ["Melody concerns the pitches that make the tune.", 1, "A"],
          ],
          "Rhythm is the timing pattern; melody is the tune's pitch sequence.",
          {
            commonErrors: [
              "Using the terms interchangeably.",
              "Only describing one element.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l12-c1-q3",
          "challenge",
          3,
          "Explain how tempo and dynamics can change the mood of a piece.",
          [
            [
              "principle",
              "Musical expression",
              "Tempo controls speed; dynamics control loudness; both shape emotion.",
            ],
          ],
          [
            ["Fast tempo can feel energetic or urgent.", 1, "M"],
            [
              "Loud dynamics can feel powerful; soft dynamics can feel gentle.",
              1,
              "M",
            ],
            [
              "Conclude that combining tempo and dynamics creates mood.",
              1,
              "A",
            ],
          ],
          "Fast/loud feels energetic; slow/soft feels calm; combinations create specific moods.",
          {
            commonErrors: [
              "Only discussing tempo or only dynamics.",
              "Ignoring mood connection.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l12-c1-q4",
          "challenge",
          6,
          "Create a 8-beat rhythm pattern for a class routine.",
          [
            [
              "skill",
              "Rhythm composition",
              "A rhythm pattern repeats sounds in time with clear beats.",
            ],
            [
              "context",
              "Class routine",
              "The pattern should be easy to perform and fit the purpose.",
            ],
          ],
          [
            ["a", "Choose a steady beat and count 8 beats.", 1, "M"],
            ["a", "Example: clap on beats 1 and 5, tap on 3 and 7.", 1, "A"],
            ["b", "Explain how your rhythm creates a mood or signal.", 1, "M"],
            [
              "b",
              "Example: steady claps signal attention; varied taps suggest movement.",
              1,
              "R",
            ],
            [
              "c",
              "Suggest one way to change dynamics and explain the effect.",
              1,
              "M",
            ],
            ["c", "Example: start soft then loud to build excitement.", 1, "A"],
          ],
          "(a) Clap/tap pattern over 8 beats. (b) It signals attention or movement. (c) Change loudness to build mood.",
          {
            parts: [
              { label: "a", prompt: "Create an 8-beat pattern.", marks: 2 },
              { label: "b", prompt: "Explain its mood/signal.", marks: 2 },
              { label: "c", prompt: "Suggest a dynamic change.", marks: 2 },
            ],
            commonErrors: [
              "No steady beat.",
              "Pattern too complex for age group.",
            ],
          },
        ),
        mcqQ(
          "pypa-u1-l12-c1-q5",
          "foundation",
          "What does tempo describe in music?",
          [
            ["a", "How loud the music is"],
            ["b", "How fast or slow the beat is"],
            ["c", "The tune's pitch"],
            ["d", "The instrument's colour"],
          ],
          "b",
          [["definition", "Tempo", "Tempo is the speed of the beat in music."]],
          [["Tempo describes speed; dynamics describe loudness.", 1, "B"]],
          "**(b)** How fast or slow the beat is",
          ["Confusing tempo with dynamics."],
        ),
        mcqQ(
          "pypa-u1-l12-c1-q6",
          "foundation",
          "What do dynamics describe in music?",
          [
            ["a", "How loud or soft the music is"],
            ["b", "How fast the beat is"],
            ["c", "The pattern of sounds"],
            ["d", "The tune you hum"],
          ],
          "a",
          [
            [
              "definition",
              "Dynamics",
              "Dynamics describe how loud or soft music is.",
            ],
          ],
          [
            [
              "Dynamics is loudness; tempo is speed; rhythm is the pattern.",
              1,
              "B",
            ],
          ],
          "**(a)** How loud or soft the music is",
          ["Confusing dynamics with tempo."],
        ),
        mcqQ(
          "pypa-u1-l12-c1-q7",
          "core",
          "In the pattern 'ta, ta, ti-ti, ta', which music element is being described?",
          [
            ["a", "Melody"],
            ["b", "Rhythm"],
            ["c", "Timbre"],
            ["d", "Harmony"],
          ],
          "b",
          [
            [
              "definition",
              "Rhythm",
              "Rhythm is the pattern of long and short sounds in music.",
            ],
          ],
          [
            [
              "Long and short sound patterns are rhythm; melody is the pitch sequence.",
              1,
              "B",
            ],
          ],
          "**(b)** Rhythm",
          ["Confusing rhythm with melody."],
        ),
        mcqQ(
          "pypa-u1-l12-c1-q8",
          "core",
          "A song is sung very quietly. Which dynamic is being used?",
          [
            ["a", "Fortissimo"],
            ["b", "Piano"],
            ["c", "Allegro"],
            ["d", "Staccato"],
          ],
          "b",
          [
            [
              "definition",
              "Dynamics terms",
              "Piano means soft; forte means loud in music notation.",
            ],
          ],
          [["Piano means soft/quiet; allegro means fast tempo.", 1, "B"]],
          "**(b)** Piano",
          ["Confusing dynamic terms with tempo terms."],
        ),
        mcqQ(
          "pypa-u1-l12-c1-q9",
          "challenge",
          "Which combination would most likely sound exciting?",
          [
            ["a", "Slow tempo, very soft"],
            ["b", "Fast tempo, loud dynamics"],
            ["c", "Slow tempo, medium volume"],
            ["d", "Fast tempo, whisper quiet"],
          ],
          "b",
          [
            [
              "principle",
              "Musical expression",
              "Fast tempo and loud dynamics combine to create energy and excitement.",
            ],
          ],
          [
            [
              "Fast plus loud creates excitement; slow plus soft creates calm.",
              1,
              "B",
            ],
          ],
          "**(b)** Fast tempo, loud dynamics",
          ["Considering tempo and dynamics separately without combining."],
        ),
        {
          id: "pypa-u1-l12-c1-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A song verse has 8 beats, and the song has 4 verses. (a) How many beats are in one verse? (b) How many beats are in the whole song?",
          response: {
            type: "numeric",
            parts: [
              { label: "Beats per verse", answer: 8 },
              { label: "Total beats", answer: 32 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Beat counting",
                statement:
                  "A beat is one pulse; total beats = beats per part x number of parts.",
              },
            ],
            steps: [
              {
                reasoning: "Read the beats given for one verse.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Multiply 8 beats by 4 verses to get 32 beats.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 8 (b) 32",
            commonErrors: [
              "Adding instead of multiplying.",
              "Forgetting there are 4 verses.",
            ],
          },
        },
        openQ(
          "pypa-u1-l12-c1-q11",
          "core",
          2,
          "Name two ways to show or feel a steady beat while listening to music.",
          [
            [
              "technique",
              "Feeling the beat",
              "Listeners can tap, clap, sway or nod along with the steady pulse.",
            ],
          ],
          [
            ["Name one way such as tapping or clapping along.", 1, "M"],
            ["Name a second way such as swaying, nodding or marching.", 1, "A"],
          ],
          "Examples: clap, tap feet, nod head, sway body, count aloud.",
          {
            commonErrors: [
              "Only naming one way.",
              "Describing melody instead of beat.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l12-c1-q12",
          "core",
          2,
          "Describe how the same melody might sound different at a fast tempo and a slow tempo.",
          [
            [
              "principle",
              "Tempo and melody",
              "Tempo changes the energy and feel of the same pitches.",
            ],
          ],
          [
            ["Fast tempo makes the melody feel energetic or urgent.", 1, "M"],
            ["Slow tempo makes the same melody feel calm or serious.", 1, "A"],
          ],
          "The same notes feel excited when fast and calm when slow; tempo changes mood.",
          {
            commonErrors: [
              "Saying the melody changes completely.",
              "Ignoring mood change.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l12-c1-q13",
          "challenge",
          3,
          "Explain why performers practise keeping a steady beat.",
          [
            [
              "principle",
              "Steady pulse",
              "A steady beat keeps the group together and gives listeners a clear sense of time.",
            ],
          ],
          [
            ["A steady beat keeps everyone playing at the same time.", 1, "M"],
            [
              "It prevents the music from speeding up or slowing down accidentally.",
              1,
              "M",
            ],
            ["Conclude that beat control is a core performing skill.", 1, "A"],
          ],
          "A steady beat keeps the group together and makes the music clear for performers and listeners.",
          {
            commonErrors: [
              "Thinking beat only matters for drummers.",
              "Ignoring group coordination.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l12-c1-q14",
          "challenge",
          3,
          "Compare a lullaby and a marching song using tempo and dynamics.",
          [
            [
              "comparison",
              "Tempo and dynamics",
              "Lullabies are slow and soft; marching songs are fast and strong.",
            ],
          ],
          [
            ["A lullaby has slow tempo and soft dynamics for calm.", 1, "M"],
            [
              "A marching song has fast tempo and strong/loud dynamics for energy.",
              1,
              "M",
            ],
            ["Conclude the elements are chosen to fit each purpose.", 1, "A"],
          ],
          "Lullaby: slow + soft = calm; marching song: fast + loud = energetic and purposeful.",
          {
            commonErrors: [
              "Only comparing one element.",
              "Not linking elements to purpose.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l12-c1-q15",
          "challenge",
          6,
          "Compose a 4-beat rhythm pattern and describe the mood it creates.",
          [
            [
              "skill",
              "Rhythm composition",
              "A clear rhythm uses a steady beat and patterns of long and short sounds.",
            ],
            [
              "context",
              "Mood",
              "The pattern should communicate a feeling such as calm or excitement.",
            ],
          ],
          [
            ["a", "Write or describe your 4-beat pattern.", 1, "M"],
            [
              "a",
              "Example: clap, clap, rest, clap — a steady pulse with a gap.",
              1,
              "A",
            ],
            ["b", "Explain which sounds are long or short.", 1, "M"],
            [
              "b",
              "Example: claps are short sounds; the rest creates space.",
              1,
              "R",
            ],
            ["c", "Explain the mood your rhythm suggests.", 1, "M"],
            ["c", "Example: the gaps feel relaxed and calm.", 1, "A"],
          ],
          "(a) Clap-clap-rest-clap. (b) Claps short, rest creates space. (c) Feels calm and relaxed.",
          {
            parts: [
              { label: "a", prompt: "Write a 4-beat pattern.", marks: 2 },
              { label: "b", prompt: "Explain long/short sounds.", marks: 2 },
              { label: "c", prompt: "Explain the mood.", marks: 2 },
            ],
            commonErrors: ["No steady beat.", "Pattern without a clear mood."],
          },
        ),
        mcqQ(
          "pypa-u1-l12-c1-q16",
          "challenge",
          "Which element makes a trumpet sound different from a flute?",
          [
            ["a", "Beat"],
            ["b", "Tempo"],
            ["c", "Timbre"],
            ["d", "Dynamics"],
          ],
          "c",
          [
            [
              "definition",
              "Timbre",
              "Timbre is the quality or colour of a sound that makes instruments different.",
            ],
          ],
          [
            [
              "Timbre is sound quality; beat, tempo and dynamics describe other aspects.",
              1,
              "B",
            ],
          ],
          "**(c)** Timbre",
          ["Confusing timbre with other music elements."],
        ),
      ],
    },
    {
      id: "pypa-u1-music-performance",
      title: "Performing and listening",
      skill:
        "Perform simple rhythms and melodies and listen actively to identify music elements and expressiveness.",
      lesson: {
        sections: [
          {
            heading: "Performance is communication",
            body: "Playing or singing music communicates ideas to listeners. Performers must keep the beat, match dynamics and show expression. Practice helps accuracy, but confidence and communication matter too.",
          },
          {
            heading: "Listening is a skill",
            body: "Active listening means noticing beat, melody, tempo and dynamics. We can describe what we hear without judging whether we like it. Listening respectfully supports performers and builds musical understanding.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypa-u1-l12-c2-q1",
          "foundation",
          "What should a performer do to keep the beat steady?",
          [
            ["a", "Ignore the tempo"],
            ["b", "Follow the steady pulse"],
            ["c", "Play as fast as possible"],
            ["d", "Stop when others make mistakes"],
          ],
          "b",
          [
            [
              "technique",
              "Steady beat",
              "Keeping the beat means following the steady pulse throughout.",
            ],
          ],
          [["A steady pulse keeps the group together.", 1, "B"]],
          "**(b)** Follow the steady pulse",
          ["Thinking speed or ignoring mistakes helps."],
        ),
        openQ(
          "pypa-u1-l12-c2-q2",
          "core",
          2,
          "Name two things an active listener should notice in music.",
          [
            [
              "skill",
              "Active listening",
              "Listeners notice elements such as beat, melody, tempo and dynamics.",
            ],
          ],
          [
            ["Name one element such as beat or melody.", 1, "M"],
            ["Name a second element such as tempo or dynamics.", 1, "A"],
          ],
          "Examples: beat, melody, rhythm, tempo, dynamics, timbre.",
          {
            commonErrors: [
              "Only saying 'nice' or 'good'.",
              "Naming only one element.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l12-c2-q3",
          "challenge",
          3,
          "Explain why performers need to listen as well as play.",
          [
            [
              "principle",
              "Ensemble awareness",
              "Performers must match others to keep the group together.",
            ],
            [
              "context",
              "Example",
              "If one player speeds up, the whole piece can fall apart.",
            ],
          ],
          [
            ["Listening helps performers match tempo and dynamics.", 1, "M"],
            ["It allows them to respond to mistakes or cues.", 1, "M"],
            [
              "Conclude that ensemble performance requires mutual awareness.",
              1,
              "A",
            ],
          ],
          "Performers must listen to stay together, match expression and respond to the group.",
          {
            commonErrors: [
              "Saying performers only need to play their part.",
              "Ignoring group coordination.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l12-c2-q4",
          "challenge",
          6,
          "Evaluate a class performance of a simple song.",
          [
            [
              "skill",
              "Performance evaluation",
              "Evaluation uses criteria such as beat, melody, expression and teamwork.",
            ],
            [
              "context",
              "Class song",
              "The performance may be strong in some areas and need improvement in others.",
            ],
          ],
          [
            ["a", "Name two strengths you could identify.", 1, "M"],
            [
              "a",
              "Examples: steady beat, clear melody, good dynamics.",
              1,
              "A",
            ],
            ["b", "Name one area for improvement.", 1, "M"],
            ["b", "Example: tempo varied or some voices too loud.", 1, "R"],
            [
              "c",
              "Explain how feedback could help the next performance.",
              1,
              "M",
            ],
            [
              "c",
              "Specific feedback helps performers adjust and improve together.",
              1,
              "A",
            ],
          ],
          "(a) Steady beat, clear melody. (b) Tempo varied/volume uneven. (c) Specific feedback guides improvement.",
          {
            parts: [
              { label: "a", prompt: "Name two strengths.", marks: 2 },
              { label: "b", prompt: "Name one improvement area.", marks: 2 },
              { label: "c", prompt: "Explain feedback value.", marks: 2 },
            ],
            commonErrors: [
              "Only criticising without strengths.",
              "Giving vague feedback.",
            ],
          },
        ),
        mcqQ(
          "pypa-u1-l12-c2-q5",
          "foundation",
          "What is 'active listening'?",
          [
            ["a", "Hearing music without thinking"],
            ["b", "Noticing and thinking about what you hear"],
            ["c", "Listening only to loud sounds"],
            ["d", "Waiting for your turn to play"],
          ],
          "b",
          [
            [
              "definition",
              "Active listening",
              "Active listening means noticing elements and thinking about them, not just hearing.",
            ],
          ],
          [
            [
              "Active listening involves noticing beat, melody, tempo and dynamics.",
              1,
              "B",
            ],
          ],
          "**(b)** Noticing and thinking about what you hear",
          ["Confusing hearing with listening."],
        ),
        mcqQ(
          "pypa-u1-l12-c2-q6",
          "foundation",
          "What helps a performer most before a class performance?",
          [
            ["a", "Practising the piece"],
            ["b", "Avoiding rehearsal"],
            ["c", "Performing only once"],
            ["d", "Ignoring the beat"],
          ],
          "a",
          [
            [
              "technique",
              "Performance preparation",
              "Rehearsal builds accuracy, confidence and timing.",
            ],
          ],
          [
            [
              "Practising improves accuracy and confidence before performing.",
              1,
              "B",
            ],
          ],
          "**(a)** Practising the piece",
          ["Underestimating the value of rehearsal."],
        ),
        mcqQ(
          "pypa-u1-l12-c2-q7",
          "core",
          "During a group performance, what should a performer do if they lose the beat?",
          [
            ["a", "Stop playing completely"],
            ["b", "Listen for the pulse and rejoin the group"],
            ["c", "Play much faster"],
            ["d", "Ignore the others"],
          ],
          "b",
          [
            [
              "technique",
              "Recovering the beat",
              "Performers recover by listening for the steady pulse and matching the group.",
            ],
          ],
          [
            [
              "Listening and matching the group restores the steady beat.",
              1,
              "B",
            ],
          ],
          "**(b)** Listen for the pulse and rejoin the group",
          ["Thinking stopping or speeding up helps."],
        ),
        mcqQ(
          "pypa-u1-l12-c2-q8",
          "core",
          "Which response shows that a listener paid attention?",
          [
            ["a", "It was nice."],
            ["b", "I noticed the drums got louder near the end."],
            ["c", "I did not like it."],
            ["d", "It was okay I guess."],
          ],
          "b",
          [
            [
              "technique",
              "Specific response",
              "Specific observations show active listening better than general opinions.",
            ],
          ],
          [
            [
              "Noticing a detail like louder drums shows attention; 'nice' does not.",
              1,
              "B",
            ],
          ],
          "**(b)** I noticed the drums got louder near the end.",
          ["Giving vague opinions instead of observations."],
        ),
        mcqQ(
          "pypa-u1-l12-c2-q9",
          "challenge",
          "Why do performers watch a conductor or group leader during a performance?",
          [
            ["a", "To look busy"],
            ["b", "To follow cues, timing and changes together"],
            ["c", "To avoid playing"],
            ["d", "To check the time"],
          ],
          "b",
          [
            [
              "principle",
              "Ensemble coordination",
              "Cues and signals help the group start, stop and change together.",
            ],
          ],
          [
            [
              "Watching cues keeps the group coordinated in timing and expression.",
              1,
              "B",
            ],
          ],
          "**(b)** To follow cues, timing and changes together",
          ["Thinking the conductor is only decorative."],
        ),
        {
          id: "pypa-u1-l12-c2-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A choir has 20 singers arranged in 4 equal rows. (a) How many rows are there? (b) How many singers are in each row?",
          response: {
            type: "numeric",
            parts: [
              { label: "Rows", answer: 4 },
              { label: "Singers per row", answer: 5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Equal groups",
                statement:
                  "When a total is split into equal groups, each group has the same number.",
              },
            ],
            steps: [
              {
                reasoning: "Read the number of rows given in the problem.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Divide 20 by 4 rows to get 5 singers per row.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 4 (b) 5",
            commonErrors: [
              "Multiplying instead of dividing.",
              "Misreading the total number of singers.",
            ],
          },
        },
        openQ(
          "pypa-u1-l12-c2-q11",
          "core",
          2,
          "Name two things a performer can do to prepare for a music performance.",
          [
            [
              "technique",
              "Performance preparation",
              "Preparation includes practising, checking equipment and planning expression.",
            ],
          ],
          [
            ["Name one preparation such as practising the piece.", 1, "M"],
            [
              "Name a second such as warming up, checking instruments or planning dynamics.",
              1,
              "A",
            ],
          ],
          "Examples: practise, warm up voice/hands, check instruments, decide dynamics and expression.",
          {
            commonErrors: [
              "Only naming one preparation.",
              "Listing things unrelated to performing.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l12-c2-q12",
          "core",
          2,
          "Describe two ways to show during a performance that you are listening to the music.",
          [
            [
              "skill",
              "Active listening",
              "Listeners can show attention through body, eyes and responses.",
            ],
          ],
          [
            [
              "Name one way such as watching the performers or conductor.",
              1,
              "M",
            ],
            [
              "Name a second way such as responding with appropriate facial expressions.",
              1,
              "A",
            ],
          ],
          "Examples: watch performers, nod along, smile at the right moments, stay quiet until applause.",
          {
            commonErrors: [
              "Only naming one way.",
              "Describing playing instead of listening.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l12-c2-q13",
          "challenge",
          3,
          "Explain why a performer should make eye contact with the audience.",
          [
            [
              "principle",
              "Audience connection",
              "Eye contact communicates expression and shows the performance is for the audience.",
            ],
          ],
          [
            [
              "Eye contact shows expression and connects performer to audience.",
              1,
              "M",
            ],
            ["It helps communicate feelings such as joy or sadness.", 1, "M"],
            [
              "Conclude that connection makes the performance more meaningful.",
              1,
              "A",
            ],
          ],
          "Eye contact shares expression and builds a connection, making the performance feel personal and alive.",
          {
            commonErrors: [
              "Thinking eye contact is only for actors.",
              "Ignoring expression and connection.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l12-c2-q14",
          "challenge",
          3,
          "Compare performing music alone versus in a group. What is harder, and why?",
          [
            [
              "comparison",
              "Solo vs group performance",
              "Solo relies on one person; group requires coordination and listening.",
            ],
          ],
          [
            [
              "Solo performance needs total personal accuracy with no one to lean on.",
              1,
              "M",
            ],
            [
              "Group performance needs coordination, listening and matching others.",
              1,
              "M",
            ],
            [
              "Conclude each has different challenges; groups add teamwork demands.",
              1,
              "A",
            ],
          ],
          "Solo needs personal accuracy; group adds listening, timing and teamwork challenges.",
          {
            commonErrors: [
              "Saying one is always easier.",
              "Ignoring the different skills each requires.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l12-c2-q15",
          "challenge",
          6,
          "Plan how you would perform a short class song confidently.",
          [
            [
              "skill",
              "Performance planning",
              "Confidence comes from preparation, knowing the music and connecting with listeners.",
            ],
            [
              "context",
              "Class song",
              "The performance should be clear, together and expressive.",
            ],
          ],
          [
            ["a", "Describe your preparation before performing.", 1, "M"],
            ["a", "Example: practise with my group and learn my part.", 1, "A"],
            ["b", "Explain how you will stay with the group.", 1, "M"],
            ["b", "Example: watch the leader and listen for the beat.", 1, "R"],
            [
              "c",
              "Suggest one way to show expression to the audience.",
              1,
              "M",
            ],
            [
              "c",
              "Example: smile on the happy parts and sing with energy.",
              1,
              "A",
            ],
          ],
          "(a) Practise and learn my part. (b) Watch leader, listen for beat. (c) Smile and sing with energy.",
          {
            parts: [
              { label: "a", prompt: "Describe preparation.", marks: 2 },
              { label: "b", prompt: "Explain staying with group.", marks: 2 },
              { label: "c", prompt: "Suggest expression.", marks: 2 },
            ],
            commonErrors: ["No preparation plan.", "Ignoring the audience."],
          },
        ),
        mcqQ(
          "pypa-u1-l12-c2-q16",
          "challenge",
          "What does 'expression' mean in a music performance?",
          [
            ["a", "Playing as fast as possible"],
            ["b", "Showing feelings through voice, face and body"],
            ["c", "Memorising all the words"],
            ["d", "Playing very loudly"],
          ],
          "b",
          [
            [
              "definition",
              "Musical expression",
              "Expression is communicating feeling through dynamics, tempo, face and body.",
            ],
          ],
          [
            [
              "Expression means showing emotion, not just speed or volume.",
              1,
              "B",
            ],
          ],
          "**(b)** Showing feelings through voice, face and body",
          ["Confusing expression with speed or loudness."],
        ),
      ],
    },
  ],
};
