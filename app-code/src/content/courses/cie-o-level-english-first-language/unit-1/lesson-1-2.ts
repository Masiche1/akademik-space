import type { Lesson } from "../../../types.ts";

export const lesson112: Lesson = {
  id: "cie-ol-fl-lesson-1-2",
  code: "1-2",
  title: "Setting, atmosphere and language",
  goal: "I CAN analyse how setting and language create atmosphere.",
  standards: ["1119 Reading: prose analysis"],
  vocabulary: [
    { term: "Atmosphere", definition: "Mood or feeling created by a text." },
    { term: "Imagery", definition: "Language appealing to the senses." },
    { term: "Symbolism", definition: "Objects representing deeper ideas." },
    { term: "Connotation", definition: "Associations beyond literal meaning." },
    {
      term: "Pathetic fallacy",
      definition: "Weather/mood mirroring emotions.",
    },
    { term: "Diction", definition: "Author's choice of words." },
  ],
  concepts: [
    {
      id: "cie-ol-fl-setting-atmosphere",
      title: "Setting and atmosphere",
      skill: "Analyse how place and description create mood.",
      lesson: {
        sections: [
          {
            heading: "Setting components",
            body: "Physical place, time period, social environment, weather — all contribute to meaning. A castle vs a beach creates different possibilities.",
          },
          {
            heading: "Creating atmosphere",
            body: "Writers use sensory description, weather, lighting, character reactions to build mood — tense, peaceful, foreboding.",
          },
          {
            heading: "Pathetic fallacy",
            body: "Nature mirrors human emotion — storm during conflict, sunshine during joy. Not always present but a common technique.",
          },
        ],
        keyFormulas: [
          {
            name: "Atmosphere",
            statement: "Setting+sensory language+weather=atmosphere/mood.",
          },
        ],
        workedExample: {
          problem: "'The wind howled through the broken windows.' Effect?",
          solution:
            "Pathetic fallacy — wind mirrors inner turmoil; 'howled', 'broken' create foreboding atmosphere.",
        },
      },
      questions: [
        {
          id: "cie-ol-fl-sa-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is 'pathetic fallacy'?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Character's sadness" },
              { id: "b", text: "Nature mirroring emotion" },
              { id: "c", text: "Bad weather description" },
              { id: "d", text: "Plot device" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Pathetic fallacy",
                statement: "Weather/nature reflects characters' emotions.",
              },
            ],
            steps: [
              {
                reasoning: "Pathetic fallacy = nature mirrors emotion.",
                working: "mirror",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Nature mirroring emotion",
            commonErrors: [
              "Choosing (c) — it's a technique, not just weather.",
            ],
          },
        },
        {
          id: "cie-ol-fl-sa-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does sensory description create atmosphere?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Sensory description",
                statement:
                  "Sight/sound/touch/taste/smell immerse reader in mood.",
              },
            ],
            steps: [
              {
                reasoning: "Appeals to senses — immersive.",
                working: "senses",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Correct.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "Appeals to senses — immerses reader in the mood.",
            commonErrors: ["Only visual — use all senses."],
          },
        },
        {
          id: "cie-ol-fl-sa-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How does setting contribute to theme?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Setting-theme link",
                statement:
                  "Place embodies ideas — restrictive society, freedom of nature.",
              },
            ],
            steps: [
              {
                reasoning: "Setting can symbolise ideas — prison=oppression.",
                working: "symbolise",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Social setting reflects societal values.",
                working: "social",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Physical constraints mirror emotional ones.",
                working: "mirror",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Link explained.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "Setting symbolises ideas — place embodies theme.",
            commonErrors: ["Treating setting as decoration only."],
          },
        },
        {
          id: "cie-ol-fl-sa-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Setting and atmosphere analysis.",
          parts: [
            { label: "a", prompt: "Define pathetic fallacy.", marks: 1 },
            { label: "b", prompt: "How sensory description works?", marks: 2 },
            { label: "c", prompt: "Setting and theme link?", marks: 3 },
            { label: "d", prompt: "Name atmosphere types.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Atmosphere",
                statement:
                  "Pathetic fallacy, sensory, setting-theme, atmosphere types.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Nature mirrors emotion.",
                working: "fallacy",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Appeals to senses — immersive mood.",
                working: "sensory",
                marks: 1,
                markCode: "AO1",
              },
              { part: "b", reasoning: "Correct.", marks: 1, markCode: "AO3" },
              {
                part: "c",
                reasoning:
                  "Setting symbolises ideas; social setting reflects values; constraints mirror emotions.",
                working: "link",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Multiple links.",
                marks: 1,
                markCode: "AO2",
              },
              { part: "c", reasoning: "Accurate.", marks: 1, markCode: "AO3" },
              {
                part: "d",
                reasoning:
                  "Tense, peaceful, foreboding, mysterious, joyful — valid types.",
                working: "types",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "d",
                reasoning: "Multiple valid.",
                marks: 1,
                markCode: "AO2",
              },
              { part: "d", reasoning: "Clear.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "(a) nature=emotion (b) senses+immersive (c) symbolises theme (d) tense/peaceful/foreboding",
            levels: [
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Correct.",
                part: "a",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "a" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct.",
                part: "b",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "b" },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Links clear.",
                part: "c",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial.",
                part: "c",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Types listed.",
                part: "d",
              },
              { level: "Level 2", marks: "1", descriptor: "Few.", part: "d" },
            ],
            commonErrors: ["Describing setting without analysing effect."],
          },
        },
        {
          id: "cie-ol-fl-sa-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Pathetic fallacy' refers to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A plot twist" },
              { id: "b", text: "Nature reflecting human emotion" },
              { id: "c", text: "A sad character" },
              { id: "d", text: "Bad weather only" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Pathetic fallacy",
                statement:
                  "Weather or nature mirrors the emotions of characters.",
              },
            ],
            steps: [
              {
                reasoning: "Pathetic fallacy = nature mirrors emotion.",
                working: "mirror",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Nature reflecting human emotion",
            commonErrors: [
              "Choosing (c) — it is a technique, not just weather.",
            ],
          },
        },
        {
          id: "cie-ol-fl-sa-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "How do writers use weather to create atmosphere?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Weather and atmosphere",
                statement:
                  "Weather conditions carry emotional associations that shape mood.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Storms suggest danger or turmoil; sunshine suggests hope.",
                working: "associations",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Creates or reinforces the mood of a scene.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Weather carries emotional associations — storms create tension, sunshine creates hope — shaping the scene's mood.",
            commonErrors: ["Describing weather without linking it to mood."],
          },
        },
        {
          id: "cie-ol-fl-sa-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Distinguish between 'setting' and 'atmosphere'.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Setting vs atmosphere",
                statement:
                  "Setting is the physical/social place; atmosphere is the mood created.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Setting = where/when; atmosphere = the feeling created there.",
                working: "place vs mood",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning:
                  "Atmosphere is produced by language within the setting.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Setting is the physical and social place; atmosphere is the mood or feeling the writing creates within it.",
            commonErrors: ["Using the terms interchangeably."],
          },
        },
        {
          id: "cie-ol-fl-sa-q8",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How can a physical setting mirror a character's inner emotional state?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Setting-emotion link",
                statement:
                  "Environments can externalise internal turmoil or peace.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Chaotic or stormy surroundings can reflect inner turmoil.",
                working: "turmoil",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Calm, open spaces can reflect peace or freedom.",
                working: "peace",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "This is often achieved through pathetic fallacy or symbolic detail.",
                working: "technique",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Link between setting and emotion explained.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Chaotic settings mirror turmoil and calm settings mirror peace, often through pathetic fallacy or symbolic detail.",
            commonErrors: [
              "Describing the setting without linking it to emotion.",
            ],
          },
        },
        {
          id: "cie-ol-fl-sa-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Atmosphere' in a text refers to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The plot structure" },
              { id: "b", text: "The mood or feeling created for the reader" },
              { id: "c", text: "The weather only" },
              { id: "d", text: "The character list" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Atmosphere",
                statement: "The mood or feeling a text creates for the reader.",
              },
            ],
            steps: [
              {
                reasoning: "Atmosphere = mood/feeling.",
                working: "mood",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** The mood or feeling created for the reader",
            commonErrors: ["Choosing (b) — weather is only one contributor."],
          },
        },
        {
          id: "cie-ol-fl-sa-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does lighting contribute to atmosphere in a described scene?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Lighting",
                statement:
                  "Light and dark carry emotional associations that shape mood.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Bright light suggests openness or safety; darkness suggests mystery or threat.",
                working: "associations",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Shadows and dimness create tension or unease.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Bright light suggests openness; darkness and shadows create mystery, threat or unease.",
            commonErrors: ["Ignoring lighting as a source of atmosphere."],
          },
        },
        {
          id: "cie-ol-fl-sa-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "A storm breaking during a heated argument is most likely an example of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Pathetic fallacy" },
              { id: "b", text: "Onomatopoeia" },
              { id: "c", text: "Simile" },
              { id: "d", text: "Alliteration" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Pathetic fallacy",
                statement: "Nature mirrors the emotions of characters.",
              },
            ],
            steps: [
              {
                reasoning: "Storm mirrors the argument's conflict.",
                working: "mirror",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Pathetic fallacy",
            commonErrors: [
              "Choosing (d) — that is sound imitation, not mood mirroring.",
            ],
          },
        },
        {
          id: "cie-ol-fl-sa-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "How can the social setting of a place shape what characters can do?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Social setting",
                statement:
                  "Rules, values and class expectations constrain or enable action.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Social rules and expectations limit or permit behaviour.",
                working: "rules",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Creates conflict when characters challenge the setting.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Social rules and expectations constrain or enable action, creating conflict when characters challenge them.",
            commonErrors: ["Treating social setting as background only."],
          },
        },
        {
          id: "cie-ol-fl-sa-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "How does the time period in which a story is set affect its meaning?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Time setting",
                statement:
                  "Historical period shapes attitudes, possibilities and themes.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Historical attitudes and values shape character behaviour and conflict.",
                working: "attitudes",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Technological and social limits define what is possible.",
                working: "limits",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Themes often engage with the concerns of the era.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "The era shapes attitudes, possibilities and themes of the story.",
            commonErrors: ["Ignoring the historical dimension of setting."],
          },
        },
        {
          id: "cie-ol-fl-sa-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of the following is a component of 'setting'?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Theme only" },
              { id: "b", text: "Plot only" },
              { id: "c", text: "Time, place, weather and social environment" },
              { id: "d", text: "Dialogue only" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Setting",
                statement:
                  "Time, place, weather and social environment of a text.",
              },
            ],
            steps: [
              {
                reasoning: "Setting includes time, place, weather and society.",
                working: "components",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Time, place, weather and social environment",
            commonErrors: ["Thinking setting means only the physical place."],
          },
        },
        {
          id: "cie-ol-fl-sa-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How does setting contribute to both the plot and the theme of a narrative?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Setting function",
                statement:
                  "Setting enables/constrains plot events and embodies themes.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Setting constrains or enables the events characters can attempt.",
                working: "constraints",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Physical obstacles or opportunities drive plot.",
                working: "plot",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Setting can symbolise ideas such as freedom or oppression.",
                working: "symbolise",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Dual function explained.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Setting constrains plot events and symbolises themes such as freedom or oppression.",
            commonErrors: ["Treating setting as decorative only."],
          },
        },
        {
          id: "cie-ol-fl-sa-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A 'foreboding' atmosphere is most effectively created by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Fast action and loud noise" },
              { id: "b", text: "Long lists of characters" },
              { id: "c", text: "Dark imagery, isolation and looming weather" },
              { id: "d", text: "Bright colours and cheerful weather" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Foreboding",
                statement:
                  "Dark imagery, isolation and threatening weather create foreboding mood.",
              },
            ],
            steps: [
              {
                reasoning: "Foreboding = sense of approaching danger.",
                working: "danger",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Dark imagery, isolation and looming weather",
            commonErrors: [
              "Choosing cheerful options — they create the opposite mood.",
            ],
          },
        },
      ],
    },
    {
      id: "cie-ol-fl-imagery-symbolism",
      title: "Imagery and symbolism",
      skill: "Analyse sensory language and symbolic meaning.",
      lesson: {
        sections: [
          {
            heading: "Types of imagery",
            body: "Visual (sight), auditory (sound), tactile (touch), olfactory (smell), gustatory (taste), kinaesthetic (movement).",
          },
          {
            heading: "Symbolism",
            body: "Objects/places/actions represent ideas — light=hope, darkness=evil, journey=self-discovery. Context determines meaning.",
          },
          {
            heading: "Connotation",
            body: "Words carry associations — 'slim' vs 'skinny', 'frugal' vs 'stingy'. Choice shapes reader's response.",
          },
        ],
        keyFormulas: [
          {
            name: "Imagery",
            statement:
              "Sensory appeals+symbols+connotations=create layered meaning.",
          },
        ],
        workedExample: {
          problem: "A recurring image of caged birds in a novel.",
          solution:
            "Symbolism — birds represent characters trapped by circumstances; cage=oppressive society.",
        },
      },
      questions: [
        {
          id: "cie-ol-fl-is-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is 'connotation'?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Dictionary definition" },
              { id: "b", text: "Word spelling" },
              { id: "c", text: "Associations beyond literal meaning" },
              { id: "d", text: "Grammar rule" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Connotation",
                statement:
                  "Associations/emotions words carry beyond literal meaning.",
              },
            ],
            steps: [
              {
                reasoning: "Connotation = associations.",
                working: "associations",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Associations beyond literal meaning",
            commonErrors: ["Choosing (b) — that's denotation."],
          },
        },
        {
          id: "cie-ol-fl-is-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Name three types of imagery.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Imagery types",
                statement:
                  "Visual, auditory, tactile, olfactory, gustatory, kinaesthetic.",
              },
            ],
            steps: [
              {
                reasoning: "Any three valid.",
                working: "types",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Correct.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Visual, auditory, tactile, olfactory, gustatory, kinaesthetic (any three).",
            commonErrors: ["Only visual — include other senses."],
          },
        },
        {
          id: "cie-ol-fl-is-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How does symbolism deepen meaning?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Symbolism",
                statement:
                  "Objects represent ideas — adds layers beyond literal.",
              },
            ],
            steps: [
              {
                reasoning: "Objects carry double meaning — literal + symbolic.",
                working: "double",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Recurring symbols create patterns/themes.",
                working: "patterns",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Context determines symbolic meaning.",
                working: "context",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Explained.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Double meaning+patterns+context=layered symbolic meaning.",
            commonErrors: ["Guessing symbols without textual evidence."],
          },
        },
        {
          id: "cie-ol-fl-is-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Imagery and symbolism.",
          parts: [
            { label: "a", prompt: "Define connotation.", marks: 1 },
            { label: "b", prompt: "Name imagery types.", marks: 3 },
            { label: "c", prompt: "How symbolism deepens meaning?", marks: 2 },
            { label: "d", prompt: "Why word choice matters?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Imagery",
                statement: "Connotation, imagery types, symbolism, diction.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Associations beyond literal meaning.",
                working: "connotation",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning:
                  "Visual, auditory, tactile, olfactory, gustatory, kinaesthetic.",
                working: "types",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Three+ valid.",
                marks: 1,
                markCode: "AO2",
              },
              { part: "b", reasoning: "Accurate.", marks: 1, markCode: "AO3" },
              {
                part: "c",
                reasoning: "Double meaning, patterns, context.",
                working: "symbolism",
                marks: 1,
                markCode: "AO2",
              },
              { part: "c", reasoning: "Correct.", marks: 1, markCode: "AO3" },
              {
                part: "d",
                reasoning:
                  "Diction shapes tone, attitude, precision — every word chosen deliberately.",
                working: "diction",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "d",
                reasoning: "Multiple effects.",
                marks: 1,
                markCode: "AO2",
              },
              { part: "d", reasoning: "Clear.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "(a) associations (b) sensory types (c) double meaning+patterns (d) tone+attitude+precision",
            levels: [
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Correct.",
                part: "a",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "a" },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Three+ types.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "One-two.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct.",
                part: "c",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "c" },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Effects clear.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial.",
                part: "d",
              },
            ],
            commonErrors: ["Identifying imagery without analysing effect."],
          },
        },
        {
          id: "cie-ol-fl-is-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Denotation' refers to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The rhyme of a word" },
              { id: "b", text: "The emotional associations of a word" },
              { id: "c", text: "The literal dictionary meaning of a word" },
              { id: "d", text: "The spelling of a word" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Denotation",
                statement: "The literal, dictionary meaning of a word.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Denotation = literal meaning; connotation = associations.",
                working: "literal",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** The literal dictionary meaning of a word",
            commonErrors: ["Choosing (b) — that is connotation."],
          },
        },
        {
          id: "cie-ol-fl-is-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does tactile imagery affect a reader?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Tactile imagery",
                statement:
                  "Touch-based description makes scenes physically real and immersive.",
              },
            ],
            steps: [
              {
                reasoning: "Touch descriptions make scenes physically present.",
                working: "physical",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Creates immersion and emotional response.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Tactile imagery makes scenes physically real, immersing the reader and shaping emotional response.",
            commonErrors: [
              "Describing the touch detail without explaining its effect.",
            ],
          },
        },
        {
          id: "cie-ol-fl-is-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Distinguish between a symbol and a metaphor.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Symbol vs metaphor",
                statement:
                  "A symbol is a recurring object representing an idea; a metaphor is a one-off direct comparison.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Symbol = object standing for idea, often recurring; metaphor = direct comparison.",
                working: "comparison",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Symbols build patterns across a text; metaphors are local figures.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "A symbol is a recurring object representing an idea; a metaphor is a direct comparison stated in the text.",
            commonErrors: ["Using the terms interchangeably."],
          },
        },
        {
          id: "cie-ol-fl-is-q8",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How can recurring imagery create thematic unity in a text?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Recurring imagery",
                statement:
                  "Repeated images build patterns that reinforce the central theme.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Repetition of an image creates a pattern readers notice.",
                working: "pattern",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "The image accumulates associations each time it appears.",
                working: "accumulate",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Pattern links disparate scenes to one central idea.",
                working: "theme",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Explained clearly.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Recurring images form patterns that accumulate meaning and bind the text's theme together.",
            commonErrors: ["Noting repetition without linking it to theme."],
          },
        },
        {
          id: "cie-ol-fl-is-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of the following is an example of olfactory imagery?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The fabric felt rough" },
              { id: "b", text: "The soup tasted bitter" },
              { id: "c", text: "The air was thick with the smell of rain" },
              { id: "d", text: "The bell rang loudly" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Olfactory imagery",
                statement: "Description appealing to the sense of smell.",
              },
            ],
            steps: [
              {
                reasoning: "Olfactory = smell; only (a) appeals to smell.",
                working: "smell",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** The air was thick with the smell of rain",
            commonErrors: ["Choosing (d) — that is gustatory (taste)."],
          },
        },
        {
          id: "cie-ol-fl-is-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does connotation shape a reader's response? Use 'slim' and 'skinny' as examples.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Connotation",
                statement:
                  "Associated meanings colour how readers judge what is described.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Slim' suggests attractiveness; 'skinny' suggests ill-health — same referent, different judgement.",
                working: "associations",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Writer's word choice therefore steers the reader's attitude.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Connotation adds associations — 'slim' flatters, 'skinny' criticises — steering the reader's judgement.",
            commonErrors: ["Treating synonyms as interchangeable."],
          },
        },
        {
          id: "cie-ol-fl-is-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "'The wind whispered secrets through the trees' is best described as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Simile" },
              { id: "b", text: "Personification" },
              { id: "c", text: "Alliteration" },
              { id: "d", text: "Hyperbole" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Personification",
                statement: "Non-human given human qualities or actions.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Wind given human action 'whispered' — personification.",
                working: "human",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Personification",
            commonErrors: [
              "Choosing (b) — no 'like' or 'as' comparison is present.",
            ],
          },
        },
        {
          id: "cie-ol-fl-is-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "How can gustatory imagery be used effectively in a descriptive passage?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Gustatory imagery",
                statement:
                  "Taste-based description adds intimacy and sensory realism.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Taste details make scenes more immediate and memorable.",
                working: "immediate",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Can also carry connotations — bitter, sweet, sour moods.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Taste descriptions make scenes immediate and can carry emotional connotations.",
            commonErrors: [
              "Adding taste detail without connecting it to mood or meaning.",
            ],
          },
        },
        {
          id: "cie-ol-fl-is-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "How can the same symbol mean different things in different texts?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Symbol context",
                statement:
                  "Symbolic meaning is determined by the context in which the symbol appears.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Symbols carry conventional associations but context fixes meaning.",
                working: "context",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Culture, era and the text's own imagery all shape interpretation.",
                working: "culture",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Therefore interpretations must be justified from the text itself.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Symbolic meaning depends on context — culture, era and the text's own associations determine interpretation.",
            commonErrors: [
              "Assuming one fixed meaning for a symbol everywhere.",
            ],
          },
        },
        {
          id: "cie-ol-fl-is-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Kinaesthetic imagery appeals primarily to the sense of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Taste" },
              { id: "b", text: "Sound" },
              { id: "c", text: "Smell" },
              { id: "d", text: "Movement and physical action" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Kinaesthetic imagery",
                statement:
                  "Description of movement, position or physical sensation.",
              },
            ],
            steps: [
              {
                reasoning: "Kinaesthetic = movement sense.",
                working: "movement",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Movement and physical action",
            commonErrors: ["Confusing with auditory or tactile imagery."],
          },
        },
        {
          id: "cie-ol-fl-is-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How do imagery and symbolism work together to develop a theme?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Imagery-symbolism link",
                statement:
                  "Sensory images create the symbols through which themes are expressed.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Imagery makes abstract ideas concrete and memorable.",
                working: "concrete",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Repeated concrete images become symbols for the theme.",
                working: "symbols",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Symbolic layer lets the theme resonate beyond the literal scene.",
                working: "resonate",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Relationship explained.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Imagery concretises ideas; recurring images become symbols that carry the theme's deeper meaning.",
            commonErrors: [
              "Treating imagery and symbolism as separate, unrelated techniques.",
            ],
          },
        },
        {
          id: "cie-ol-fl-is-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A dove appearing repeatedly in a poem most likely symbolises:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Peace or innocence" },
              { id: "b", text: "Wealth" },
              { id: "c", text: "War or violence" },
              { id: "d", text: "Speed" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Dove symbolism",
                statement:
                  "The dove is a conventional symbol of peace and innocence.",
              },
            ],
            steps: [
              {
                reasoning: "Dove = conventional peace symbol.",
                working: "peace",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Peace or innocence",
            commonErrors: [
              "Choosing (b) — war imagery usually involves weapons or birds of prey.",
            ],
          },
        },
      ],
    },
    {
      id: "cie-ol-fl-language-analysis",
      title: "Language analysis in prose",
      skill: "Analyse diction, syntax and figurative language.",
      lesson: {
        sections: [
          {
            heading: "Diction",
            body: "Formal/informal, simple/complex, concrete/abstract — word choice reveals character, tone, purpose.",
          },
          {
            heading: "Syntax",
            body: "Sentence structure — short sentences create urgency; long sentences create flow or complexity. Fragments for effect.",
          },
          {
            heading: "Figurative language",
            body: "Simile, metaphor, personification, hyperbole, alliteration — create vivid effects and emphasise ideas.",
          },
        ],
        keyFormulas: [
          {
            name: "Language analysis",
            statement:
              "Diction+syntax+figurative language=create style and effect.",
          },
        ],
        workedExample: {
          problem: "'The house swallowed them whole.' Technique?",
          solution:
            "Personification + metaphor — house given human action; emphasises overwhelming feeling.",
        },
      },
      questions: [
        {
          id: "cie-ol-fl-la-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is 'syntax'?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Rhythm" },
              { id: "b", text: "Punctuation" },
              { id: "c", text: "Word choice" },
              { id: "d", text: "Sentence structure" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Syntax",
                statement: "Sentence structure and arrangement.",
              },
            ],
            steps: [
              {
                reasoning: "Syntax = sentence structure.",
                working: "structure",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Sentence structure",
            commonErrors: ["Choosing (b) — that's diction."],
          },
        },
        {
          id: "cie-ol-fl-la-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does sentence length affect prose?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Sentence length",
                statement: "Short=urgency/emphasis; long=flow/complexity.",
              },
            ],
            steps: [
              {
                reasoning: "Short creates urgency; long creates flow.",
                working: "effects",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Correct.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "Short=urgency/emphasis; long=flow/complexity.",
            commonErrors: ["Ignoring length variation."],
          },
        },
        {
          id: "cie-ol-fl-la-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How does diction reveal character?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Diction-character",
                statement:
                  "Word choice shows education, attitude, emotional state.",
              },
            ],
            steps: [
              {
                reasoning: "Complex vocabulary suggests education.",
                working: "education",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Slang/informal suggests casual attitude.",
                working: "attitude",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Harsh words reveal anger/frustration.",
                working: "emotion",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "Word choice reveals education, attitude, emotion.",
            commonErrors: ["Not linking words to character traits."],
          },
        },
        {
          id: "cie-ol-fl-la-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Language analysis.",
          parts: [
            { label: "a", prompt: "Define syntax.", marks: 1 },
            { label: "b", prompt: "Sentence length effects?", marks: 2 },
            { label: "c", prompt: "How diction reveals character?", marks: 3 },
            { label: "d", prompt: "Name figurative devices.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Language",
                statement:
                  "Syntax, sentence length, diction, figurative devices.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Sentence structure.",
                working: "syntax",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Short=urgency; long=flow.",
                working: "length",
                marks: 1,
                markCode: "AO1",
              },
              { part: "b", reasoning: "Correct.", marks: 1, markCode: "AO3" },
              {
                part: "c",
                reasoning: "Education, attitude, emotion revealed.",
                working: "diction",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Multiple aspects.",
                marks: 1,
                markCode: "AO2",
              },
              { part: "c", reasoning: "Accurate.", marks: 1, markCode: "AO3" },
              {
                part: "d",
                reasoning:
                  "Simile, metaphor, personification, hyperbole, alliteration.",
                working: "devices",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "d",
                reasoning: "Multiple valid.",
                marks: 1,
                markCode: "AO2",
              },
              { part: "d", reasoning: "Clear.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "(a) sentence structure (b) short/long effects (c) education/attitude/emotion (d) figurative devices",
            levels: [
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Correct.",
                part: "a",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "a" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct.",
                part: "b",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "b" },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Multiple aspects.",
                part: "c",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial.",
                part: "c",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Devices listed.",
                part: "d",
              },
              { level: "Level 2", marks: "1", descriptor: "Few.", part: "d" },
            ],
            commonErrors: ["Identifying techniques without explaining effect."],
          },
        },
        {
          id: "cie-ol-fl-la-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Diction' refers to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sentence structure" },
              { id: "b", text: "An author's choice of words" },
              { id: "c", text: "Rhythm and rhyme" },
              { id: "d", text: "Punctuation patterns" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Diction",
                statement: "The author's choice of words.",
              },
            ],
            steps: [
              {
                reasoning: "Diction = word choice.",
                working: "words",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** An author's choice of words",
            commonErrors: ["Choosing (b) — that is syntax."],
          },
        },
        {
          id: "cie-ol-fl-la-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "How do sentence fragments affect prose style?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Fragments",
                statement:
                  "Incomplete sentences create emphasis, urgency or a voice-like rhythm.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Fragments break expectations, drawing attention to key ideas.",
                working: "emphasis",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Can mirror urgency, shock or natural speech.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Fragments create emphasis and urgency, often mirroring natural speech or heightened emotion.",
            commonErrors: ["Assuming fragments are always errors."],
          },
        },
        {
          id: "cie-ol-fl-la-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "How can alliteration create effect in prose?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Alliteration",
                statement:
                  "Repeated initial consonant sounds create rhythm and emphasis.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Repeated consonants make phrases memorable and musical.",
                working: "musical",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Can emphasise a key word or create mood through sound quality.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Alliteration adds rhythm and memorability, emphasising key words and shaping mood through sound.",
            commonErrors: [
              "Identifying alliteration without explaining its effect.",
            ],
          },
        },
        {
          id: "cie-ol-fl-la-q8",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How can syntax mirror a character's mental state?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Syntax-psychology",
                statement:
                  "Sentence structure can externalise confusion, calm, urgency or chaos.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Broken, fragmentary syntax mirrors confusion or distress.",
                working: "confusion",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Long, flowing sentences suggest calm or contemplation.",
                working: "calm",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Short, abrupt sentences create urgency or panic.",
                working: "urgency",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Link explained.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Syntax mirrors mental state — fragments suggest confusion, long sentences calm, short sentences urgency.",
            commonErrors: [
              "Analysing sentence structure without linking to character.",
            ],
          },
        },
        {
          id: "cie-ol-fl-la-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A metaphor is best defined as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Exaggeration for effect" },
              { id: "b", text: "A comparison using 'like' or 'as'" },
              { id: "c", text: "Repeated consonant sounds" },
              {
                id: "d",
                text: "A direct comparison stating one thing is another",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Metaphor",
                statement: "Direct comparison — one thing stated as another.",
              },
            ],
            steps: [
              {
                reasoning: "Metaphor = direct equation, no 'like/as'.",
                working: "direct",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(d)** A direct comparison stating one thing is another",
            commonErrors: ["Choosing (b) — that is a simile."],
          },
        },
        {
          id: "cie-ol-fl-la-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does formal versus informal diction reveal social context?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Register",
                statement:
                  "Formality of word choice signals social setting, relationships and status.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Formal diction suits official settings; informal suits intimate ones.",
                working: "settings",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Shift between registers can signal changing relationships or tension.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Register signals social setting and relationships; shifts in formality can reveal changing dynamics.",
            commonErrors: [
              "Labeling register without linking it to context or character.",
            ],
          },
        },
        {
          id: "cie-ol-fl-la-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "'Time is a thief' is an example of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Simile" },
              { id: "b", text: "Metaphor" },
              { id: "c", text: "Alliteration" },
              { id: "d", text: "Onomatopoeia" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Metaphor",
                statement: "Direct comparison without 'like' or 'as'.",
              },
            ],
            steps: [
              {
                reasoning: "Time stated as thief — direct metaphor.",
                working: "direct",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Metaphor",
            commonErrors: ["Choosing (b) — no 'like' or 'as' appears."],
          },
        },
        {
          id: "cie-ol-fl-la-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "How can hyperbole be used effectively in prose?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Hyperbole",
                statement:
                  "Deliberate exaggeration for emphasis or comic effect.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Exaggeration emphasises intensity of feeling or scale of event.",
                working: "emphasis",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Can also create humour or convey a character's subjective view.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Hyperbole emphasises intensity or scale and can create humour or show subjective perception.",
            commonErrors: ["Treating hyperbole as literal statement."],
          },
        },
        {
          id: "cie-ol-fl-la-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "How can sentence variety control pacing in an extract?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Pacing",
                statement:
                  "Mixing sentence lengths controls the speed at which readers move through a text.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Short sentences accelerate pace and create tension.",
                working: "fast",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Long, complex sentences slow pace and invite reflection.",
                working: "slow",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Alternating lengths creates rhythm and dramatic contrast.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Sentence variety controls pacing — short sentences accelerate, long sentences slow, contrast creates rhythm.",
            commonErrors: [
              "Describing sentence types without linking to pace.",
            ],
          },
        },
        {
          id: "cie-ol-fl-la-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Personification involves:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Giving human qualities to non-human things" },
              { id: "b", text: "Comparing two things using 'like'" },
              { id: "c", text: "Exaggerating for effect" },
              { id: "d", text: "Repeating vowel sounds" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Personification",
                statement: "Non-human given human qualities or actions.",
              },
            ],
            steps: [
              {
                reasoning: "Personification = human qualities to non-human.",
                working: "human",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Giving human qualities to non-human things",
            commonErrors: ["Choosing (b) — that is simile."],
          },
        },
        {
          id: "cie-ol-fl-la-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How do diction and syntax combine to create tone in a passage?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Diction-syntax tone",
                statement:
                  "Word choice and sentence structure work together to establish attitude.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Diction sets emotional colouring through connotation.",
                working: "diction",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Syntax controls rhythm and emphasis, reinforcing or contrasting diction.",
                working: "syntax",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Together they create a consistent or shifting tone.",
                working: "tone",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Interaction explained.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Diction colours emotion while syntax controls rhythm; together they build the passage's tone.",
            commonErrors: [
              "Analysing diction and syntax separately without linking them.",
            ],
          },
        },
        {
          id: "cie-ol-fl-la-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A series of short, abrupt sentences most often creates a sense of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Nostalgia" },
              { id: "b", text: "Urgency or tension" },
              { id: "c", text: "Formal distance" },
              { id: "d", text: "Leisurely calm" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Sentence length effect",
                statement:
                  "Short sentences create urgency, emphasis or tension.",
              },
            ],
            steps: [
              {
                reasoning: "Short sentences = urgency/tension.",
                working: "urgency",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Urgency or tension",
            commonErrors: [
              "Choosing (b) — long flowing sentences create calm.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cie-ol-fl-language-notes-1",
      title: "Language analysis — revision notes",
      summary: "Atmosphere, imagery, symbolism, diction, syntax.",
      sections: [
        {
          heading: "Language",
          body: "Atmosphere via sensory description + pathetic fallacy. Imagery: visual/auditory/tactile/etc. Symbolism: objects=ideas. Diction reveals character; syntax controls pace.",
        },
      ],
    },
  ],
};
