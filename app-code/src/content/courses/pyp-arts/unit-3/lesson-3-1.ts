import type { Lesson } from "../../../types.ts";
import { mcqQ, openQ } from "../helpers.ts";

export const lesson31: Lesson = {
  id: "pypa-u3-lesson-3-1",
  code: "3-1",
  title: "Arts Across Cultures",
  goal: "I CAN compare art forms from different cultures and explain how art expresses identity, beliefs and community values.",
  standards: [
    "PYP Arts: Visual arts",
    "PYP Arts: Music",
    "PYP Arts: Drama",
    "PYP transdisciplinary theme: Who We Are",
    "PYP transdisciplinary theme: Sharing the Planet",
  ],
  vocabulary: [
    {
      term: "Culture",
      definition:
        "Shared ways of life including art, music, beliefs and traditions.",
    },
    {
      term: "Art form",
      definition:
        "A type of art such as painting, dance, music, theatre or craft.",
    },
    {
      term: "Symbol",
      definition:
        "An image, object or gesture that carries meaning within a culture.",
    },
    {
      term: "Tradition",
      definition: "A practice passed down through generations.",
    },
    {
      term: "Intercultural understanding",
      definition:
        "Learning about and respecting different cultural expressions.",
    },
    {
      term: "Context",
      definition: "The circumstances and meanings behind an artwork.",
    },
  ],
  concepts: [
    {
      id: "pypa-u3-cultural-art-forms",
      title: "Cultural art forms",
      skill:
        "Identify and compare art forms such as visual art, music, dance and drama across cultures.",
      lesson: {
        sections: [
          {
            heading: "Art expresses culture",
            body: "Different cultures create art for different reasons: to celebrate, remember, worship, teach or entertain. Masks, dances, songs and stories carry meanings that may not be obvious to outsiders. Learning context helps us understand rather than judge.",
          },
          {
            heading: "Comparing with respect",
            body: "We can compare art forms by asking what materials are used, who creates them and what purpose they serve. Similarities may appear, such as rhythm in music or storytelling in drama, but meanings differ. Respect means asking questions and crediting sources.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypa-u3-l31-c1-q1",
          "foundation",
          "Which is an example of cultural art?",
          [
            ["a", "A random doodle"],
            ["b", "A traditional mask used in a ceremony"],
            ["c", "A copied logo"],
            ["d", "A test paper"],
          ],
          "b",
          [
            [
              "definition",
              "Cultural art",
              "Cultural art expresses shared beliefs, traditions or community values.",
            ],
          ],
          [
            [
              "A ceremonial mask carries cultural meaning; doodles and logos are not necessarily cultural art.",
              1,
              "B",
            ],
          ],
          "**(b)** A traditional mask used in a ceremony",
          ["Confusing any image with cultural art."],
        ),
        openQ(
          "pypa-u3-l31-c1-q2",
          "core",
          2,
          "Name two purposes art might serve in a culture.",
          [
            [
              "principle",
              "Purpose of art",
              "Art may celebrate, remember, worship, teach or entertain.",
            ],
          ],
          [
            ["Name one purpose such as celebration or remembrance.", 1, "M"],
            ["Name a second purpose such as teaching or worship.", 1, "A"],
          ],
          "Examples: celebrate harvest, remember ancestors, teach stories, entertain, mark rituals.",
          {
            commonErrors: [
              "Only naming entertainment.",
              "Only giving one purpose.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l31-c1-q3",
          "challenge",
          3,
          "Explain why it is important to learn context before judging another culture's art.",
          [
            [
              "principle",
              "Contextual understanding",
              "Meaning depends on culture, history and purpose.",
            ],
          ],
          [
            ["Symbols may mean different things across cultures.", 1, "M"],
            [
              "What looks strange may have deep meaning or practical purpose.",
              1,
              "M",
            ],
            [
              "Conclude that context prevents misunderstanding and disrespect.",
              1,
              "A",
            ],
          ],
          "Context explains symbols and purposes, helping us understand rather than judge unfamiliar art.",
          {
            commonErrors: [
              "Judging by appearance alone.",
              "Treating all art as universal.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l31-c1-q4",
          "challenge",
          6,
          "Compare a community mural and a traditional dance from the same culture.",
          [
            [
              "context",
              "Comparing art forms",
              "Different forms can share community purpose but use different elements.",
            ],
            [
              "skill",
              "Cultural comparison",
              "Compare materials, purpose and participation.",
            ],
          ],
          [
            ["a", "Name one similarity between the two art forms.", 1, "M"],
            ["a", "Example: both celebrate community identity.", 1, "A"],
            ["b", "Name one difference in how they are experienced.", 1, "M"],
            [
              "b",
              "Example: mural is visual/static; dance is movement/performance.",
              1,
              "R",
            ],
            ["c", "Explain why both matter to the community.", 1, "M"],
            [
              "c",
              "They preserve stories, values and shared identity in different ways.",
              1,
              "A",
            ],
          ],
          "(a) Both celebrate identity. (b) Mural visual; dance movement. (c) They preserve stories and values.",
          {
            parts: [
              { label: "a", prompt: "Name one similarity.", marks: 2 },
              { label: "b", prompt: "Name one difference.", marks: 2 },
              { label: "c", prompt: "Explain community value.", marks: 2 },
            ],
            commonErrors: [
              "Treating all art as identical.",
              "Ignoring cultural purpose.",
            ],
          },
        ),
        mcqQ(
          "pypa-u3-l31-c1-q5",
          "foundation",
          "What is a 'tradition' in culture?",
          [
            ["a", "A new invention"],
            ["b", "A practice passed down through generations"],
            ["c", "A famous painting"],
            ["d", "A type of music only"],
          ],
          "b",
          [
            [
              "definition",
              "Tradition",
              "A tradition is a practice, story or art form passed down through generations.",
            ],
          ],
          [
            [
              "Traditions are inherited practices; new inventions are not traditions.",
              1,
              "B",
            ],
          ],
          "**(b)** A practice passed down through generations",
          ["Confusing tradition with modern invention."],
        ),
        mcqQ(
          "pypa-u3-l31-c1-q6",
          "foundation",
          "Which art form tells stories through movement?",
          [
            ["a", "Painting"],
            ["b", "Dance"],
            ["c", "Sculpture"],
            ["d", "Weaving"],
          ],
          "b",
          [
            [
              "definition",
              "Art forms",
              "Dance and drama tell stories through movement and performance.",
            ],
          ],
          [
            [
              "Dance uses movement to tell stories; painting and sculpture are visual.",
              1,
              "B",
            ],
          ],
          "**(b)** Dance",
          ["Confusing visual art with performance art."],
        ),
        mcqQ(
          "pypa-u3-l31-c1-q7",
          "core",
          "Why do different cultures create art?",
          [
            ["a", "Only to sell it"],
            ["b", "To celebrate, remember, teach, worship or entertain"],
            ["c", "Only for decoration"],
            ["d", "To copy other cultures"],
          ],
          "b",
          [
            [
              "principle",
              "Purpose of art",
              "Art serves many purposes: celebration, remembrance, teaching, worship and entertainment.",
            ],
          ],
          [["Art has many purposes beyond decoration or sale.", 1, "B"]],
          "**(b)** To celebrate, remember, teach, worship or entertain",
          ["Thinking art has only one purpose."],
        ),
        mcqQ(
          "pypa-u3-l31-c1-q8",
          "core",
          "What is a 'symbol' in cultural art?",
          [
            ["a", "A type of colour"],
            ["b", "An image, object or gesture carrying shared meaning"],
            ["c", "A painting frame"],
            ["d", "An art material"],
          ],
          "b",
          [
            [
              "definition",
              "Symbol",
              "A symbol represents an idea or meaning within a culture.",
            ],
          ],
          [
            [
              "Symbols carry meaning like a dove for peace; they are not just decoration.",
              1,
              "B",
            ],
          ],
          "**(b)** An image, object or gesture carrying shared meaning",
          ["Confusing symbols with decoration."],
        ),
        mcqQ(
          "pypa-u3-l31-c1-q9",
          "challenge",
          "Why might the same gesture mean different things in two cultures?",
          [
            ["a", "Gestures always mean the same thing"],
            ["b", "Meanings are shaped by culture and context"],
            ["c", "Gestures have no meaning"],
            ["d", "Only words have meaning"],
          ],
          "b",
          [
            [
              "principle",
              "Cultural meaning",
              "Symbols and gestures carry meanings specific to each culture.",
            ],
          ],
          [["Cultural context shapes what gestures and symbols mean.", 1, "B"]],
          "**(b)** Meanings are shaped by culture and context",
          ["Assuming meaning is universal."],
        ),
        {
          id: "pypa-u3-l31-c1-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A museum display shows 4 masks and 3 drums. (a) How many masks are shown? (b) How many objects are in the display in total?",
          response: {
            type: "numeric",
            parts: [
              { label: "Masks", answer: 4 },
              { label: "Total objects", answer: 7 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Counting cultural objects",
                statement:
                  "Counts of each object type can be read and combined for totals.",
              },
            ],
            steps: [
              {
                reasoning: "Read the number of masks: 4.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Add masks and drums: 4 + 3 = 7.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 4 (b) 7",
            commonErrors: [
              "Adding before answering part (a).",
              "Miscounting the objects.",
            ],
          },
        },
        openQ(
          "pypa-u3-l31-c1-q11",
          "core",
          2,
          "Name two questions to ask when learning about another culture's art.",
          [
            [
              "skill",
              "Cultural inquiry",
              "Good questions explore purpose, meaning, materials and who creates the art.",
            ],
          ],
          [
            ["Name one question such as 'What is this art for?'.", 1, "M"],
            [
              "Name a second such as 'What does this symbol mean here?'.",
              1,
              "A",
            ],
          ],
          "Examples: 'Who makes this art?', 'What does it celebrate?', 'What materials are used?', 'What does this symbol mean?'",
          {
            commonErrors: [
              "Only judging by appearance.",
              "Naming only one question.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l31-c1-q12",
          "core",
          2,
          "Describe how music from two different cultures might be similar and different.",
          [
            [
              "comparison",
              "Cross-cultural music",
              "Music shares elements like rhythm and melody but differs in instruments, style and purpose.",
            ],
          ],
          [
            ["Name one similarity such as rhythm or storytelling.", 1, "M"],
            ["Name one difference such as instruments or purpose.", 1, "A"],
          ],
          "Example: both use rhythm and melody; one may use drums for celebration, another flutes for ceremony.",
          {
            commonErrors: [
              "Only naming differences or only similarities.",
              "Stereotyping cultures.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l31-c1-q13",
          "challenge",
          3,
          "Explain why learning context prevents disrespect when viewing another culture's art.",
          [
            [
              "principle",
              "Context and respect",
              "Understanding purpose and meaning prevents misreading sacred or meaningful art.",
            ],
          ],
          [
            ["Symbols may carry meanings outsiders do not know.", 1, "M"],
            [
              "Context explains why art looks or is used a certain way.",
              1,
              "M",
            ],
            [
              "Conclude that context turns judgement into understanding.",
              1,
              "A",
            ],
          ],
          "Context reveals meanings and purposes, preventing us from misjudging or mocking unfamiliar art.",
          {
            commonErrors: [
              "Judging by appearance alone.",
              "Ignoring cultural purpose.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l31-c1-q14",
          "challenge",
          3,
          "Compare a folk song and a classical concert piece in terms of purpose and audience.",
          [
            [
              "comparison",
              "Folk vs classical music",
              "Folk songs often serve community life; classical pieces often serve formal performance.",
            ],
          ],
          [
            [
              "Folk songs often serve daily life and community identity.",
              1,
              "M",
            ],
            [
              "Classical pieces often serve concerts and formal audiences.",
              1,
              "M",
            ],
            ["Conclude purpose and audience shape the style of each.", 1, "A"],
          ],
          "Folk songs serve community life; classical pieces serve formal performance — purpose shapes style.",
          {
            commonErrors: [
              "Treating one as better art.",
              "Ignoring audience and purpose.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l31-c1-q15",
          "challenge",
          6,
          "Compare two cultural celebrations that use different art forms (e.g. masks and dance).",
          [
            [
              "context",
              "Comparing celebrations",
              "Different art forms can serve the same cultural purpose differently.",
            ],
            [
              "skill",
              "Cultural comparison",
              "Compare materials, participation and meaning.",
            ],
          ],
          [
            ["a", "Name one art form used in each celebration.", 1, "M"],
            ["a", "Example: masks in one, dance in the other.", 1, "A"],
            ["b", "Name one similarity in purpose.", 1, "M"],
            [
              "b",
              "Example: both celebrate community identity or mark a season.",
              1,
              "R",
            ],
            ["c", "Name one difference in how they are experienced.", 1, "M"],
            [
              "c",
              "Example: masks are worn and seen; dance is performed and watched/moved.",
              1,
              "A",
            ],
          ],
          "(a) Masks and dance. (b) Both celebrate identity. (c) Masks worn; dance performed.",
          {
            parts: [
              { label: "a", prompt: "Name art forms.", marks: 2 },
              { label: "b", prompt: "Name one similarity.", marks: 2 },
              { label: "c", prompt: "Name one difference.", marks: 2 },
            ],
            commonErrors: [
              "Treating celebrations as identical.",
              "Ignoring how art forms differ.",
            ],
          },
        ),
        mcqQ(
          "pypa-u3-l31-c1-q16",
          "challenge",
          "Which action best shows intercultural understanding of another culture's art?",
          [
            ["a", "Copying it as decoration"],
            ["b", "Asking community members to explain its meaning"],
            ["c", "Judging it as strange"],
            ["d", "Using it without context"],
          ],
          "b",
          [
            [
              "principle",
              "Intercultural understanding",
              "Learning from community members builds accurate, respectful understanding.",
            ],
          ],
          [
            [
              "Asking those who know the culture shows respect and builds understanding.",
              1,
              "B",
            ],
          ],
          "**(b)** Asking community members to explain its meaning",
          ["Confusing copying or judging with understanding."],
        ),
      ],
    },
    {
      id: "pypa-u3-respect-appropriation",
      title: "Respect and cultural borrowing",
      skill:
        "Explain the difference between respectful appreciation and harmful appropriation of cultural art.",
      lesson: {
        sections: [
          {
            heading: "Appreciation vs appropriation",
            body: "**Appreciation** means learning about and respecting another culture's art with permission and context. **Appropriation** means taking cultural symbols or styles without understanding or credit, often turning sacred or meaningful art into decoration.",
          },
          {
            heading: "Ask before borrowing",
            body: "Before using another culture's art, ask: Is it sacred? Is it okay to copy? Who should be credited? Sometimes the best choice is to create original work inspired by ideas rather than copying symbols.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypa-u3-l31-c2-q1",
          "foundation",
          "Which is respectful cultural appreciation?",
          [
            ["a", "Copying sacred symbols as decoration"],
            ["b", "Learning about an art form with community guidance"],
            ["c", "Mocking a traditional costume"],
            ["d", "Claiming another culture's style as your own"],
          ],
          "b",
          [
            [
              "definition",
              "Appreciation",
              "Appreciation involves learning, permission and respect.",
            ],
          ],
          [
            [
              "Learning with guidance respects the culture; copying or mocking does not.",
              1,
              "B",
            ],
          ],
          "**(b)** Learning about an art form with community guidance",
          ["Confusing copying with appreciation."],
        ),
        openQ(
          "pypa-u3-l31-c2-q2",
          "core",
          2,
          "Name two questions to ask before borrowing cultural art.",
          [
            [
              "principle",
              "Cultural borrowing",
              "Permission, sacredness and credit matter.",
            ],
          ],
          [
            ["Ask whether the art is sacred or restricted.", 1, "M"],
            [
              "Ask who should be credited or whether copying is allowed.",
              1,
              "A",
            ],
          ],
          "Examples: 'Is this sacred?', 'May I use this symbol?', 'Who should I credit?'",
          {
            commonErrors: [
              "Borrowing without asking.",
              "Only asking about looks.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l31-c2-q3",
          "challenge",
          3,
          "Explain why copying a sacred symbol can be harmful even if unintentional.",
          [
            [
              "principle",
              "Appropriation harm",
              "Sacred symbols carry meaning; misuse can disrespect and confuse meaning.",
            ],
          ],
          [
            ["Symbols may have spiritual or cultural significance.", 1, "M"],
            [
              "Copying without context can turn meaning into decoration.",
              1,
              "M",
            ],
            [
              "Conclude that permission and understanding prevent harm.",
              1,
              "A",
            ],
          ],
          "Sacred symbols carry meaning; using them without context can disrespect and distort their significance.",
          {
            commonErrors: [
              "Saying intention removes harm.",
              "Ignoring cultural meaning.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l31-c2-q4",
          "challenge",
          6,
          "A student wants to use a traditional pattern in their artwork.",
          [
            [
              "context",
              "Cultural borrowing decision",
              "The student must decide between borrowing, learning or creating original work.",
            ],
          ],
          [
            ["a", "Name two respectful options.", 1, "M"],
            [
              "a",
              "Examples: ask permission or create an original pattern inspired by ideas.",
              1,
              "A",
            ],
            ["b", "Explain one risk of copying the pattern directly.", 1, "M"],
            [
              "b",
              "Risk: it may be sacred, restricted or misrepresent the culture.",
              1,
              "R",
            ],
            [
              "c",
              "Suggest how the student could show respect if they use it.",
              1,
              "M",
            ],
            [
              "c",
              "Example: credit the culture, explain meaning and avoid mocking.",
              1,
              "A",
            ],
          ],
          "(a) Ask permission or create original work. (b) Sacred/restricted risk. (c) Credit culture and explain meaning.",
          {
            parts: [
              { label: "a", prompt: "Name two respectful options.", marks: 2 },
              { label: "b", prompt: "Explain one risk.", marks: 2 },
              { label: "c", prompt: "Suggest respect strategy.", marks: 2 },
            ],
            commonErrors: ["Copying without asking.", "No credit or context."],
          },
        ),
        mcqQ(
          "pypa-u3-l31-c2-q5",
          "foundation",
          "What is 'appropriation' of cultural art?",
          [
            ["a", "Learning about art respectfully"],
            [
              "b",
              "Taking cultural symbols or styles without understanding or credit",
            ],
            ["c", "Buying art from artists"],
            ["d", "Drawing your own pictures"],
          ],
          "b",
          [
            [
              "definition",
              "Appropriation",
              "Appropriation takes cultural elements without permission, understanding or credit.",
            ],
          ],
          [
            [
              "Appropriation lacks permission and context; appreciation involves learning and respect.",
              1,
              "B",
            ],
          ],
          "**(b)** Taking cultural symbols or styles without understanding or credit",
          ["Confusing appropriation with appreciation."],
        ),
        mcqQ(
          "pypa-u3-l31-c2-q6",
          "foundation",
          "What is 'appreciation' of cultural art?",
          [
            ["a", "Copying sacred symbols"],
            ["b", "Learning about and respecting another culture's art"],
            ["c", "Claiming it as your own"],
            ["d", "Ignoring its meaning"],
          ],
          "b",
          [
            [
              "definition",
              "Appreciation",
              "Appreciation means learning about, respecting and crediting cultural art.",
            ],
          ],
          [
            [
              "Appreciation involves learning and respect; copying or claiming is not appreciation.",
              1,
              "B",
            ],
          ],
          "**(b)** Learning about and respecting another culture's art",
          ["Confusing respect with copying."],
        ),
        mcqQ(
          "pypa-u3-l31-c2-q7",
          "core",
          "Why can copying a sacred symbol be harmful even if unintentional?",
          [
            ["a", "It cannot be harmful"],
            [
              "b",
              "Sacred symbols carry meaning and misuse can disrespect or distort them",
            ],
            ["c", "Only artists can be harmed"],
            ["d", "It is always fine if pretty"],
          ],
          "b",
          [
            [
              "principle",
              "Appropriation harm",
              "Sacred symbols hold significance; misuse can disrespect and confuse meaning.",
            ],
          ],
          [
            [
              "Sacred symbols carry meaning; misuse can harm regardless of intention.",
              1,
              "B",
            ],
          ],
          "**(b)** Sacred symbols carry meaning and misuse can disrespect or distort them",
          ["Thinking intention removes harm."],
        ),
        mcqQ(
          "pypa-u3-l31-c2-q8",
          "core",
          "What should you do before using another culture's design in your artwork?",
          [
            ["a", "Copy it exactly"],
            ["b", "Ask permission and learn what it means"],
            ["c", "Change the colours only"],
            ["d", "Use it secretly"],
          ],
          "b",
          [
            [
              "principle",
              "Cultural borrowing",
              "Permission and understanding come before using cultural elements.",
            ],
          ],
          [["Asking permission and learning meaning shows respect.", 1, "B"]],
          "**(b)** Ask permission and learn what it means",
          ["Thinking small changes make copying respectful."],
        ),
        mcqQ(
          "pypa-u3-l31-c2-q9",
          "challenge",
          "Why is 'I didn't know' not always enough when misusing cultural art?",
          [
            ["a", "Knowledge removes all responsibility"],
            [
              "b",
              "We are responsible for learning before using cultural elements",
            ],
            ["c", "It never matters"],
            ["d", "Only experts should care"],
          ],
          "b",
          [
            [
              "principle",
              "Responsibility",
              "We have a duty to learn before borrowing cultural art, even if harm was unintentional.",
            ],
          ],
          [
            [
              "Responsibility means learning first; ignorance does not erase impact.",
              1,
              "B",
            ],
          ],
          "**(b)** We are responsible for learning before using cultural elements",
          ["Thinking lack of knowledge excuses harm."],
        ),
        {
          id: "pypa-u3-l31-c2-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A student wants to use 3 cultural patterns in a project. They ask permission for 2 of them. (a) How many patterns did they get permission for? (b) How many patterns did they NOT get permission for?",
          response: {
            type: "numeric",
            parts: [
              { label: "Permission granted", answer: 2 },
              { label: "No permission", answer: 1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Permission counting",
                statement:
                  "Borrowed items can be split into permitted and unpermitted groups.",
              },
            ],
            steps: [
              {
                reasoning: "Read how many patterns had permission: 2.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Subtract from total: 3 - 2 = 1 pattern without permission.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 2 (b) 1",
            commonErrors: [
              "Swapping permitted and unpermitted.",
              "Forgetting there were 3 patterns total.",
            ],
          },
        },
        openQ(
          "pypa-u3-l31-c2-q11",
          "core",
          2,
          "Name two signs that cultural art may be sacred or restricted.",
          [
            [
              "context",
              "Sacred art",
              "Sacred or restricted art may be used only in ceremonies or by certain people.",
            ],
          ],
          [
            ["Name one sign such as use in ceremonies or rituals.", 1, "M"],
            [
              "Name a second such as community elders saying it is restricted.",
              1,
              "A",
            ],
          ],
          "Examples: used only in ceremonies, worn by specific people, elders say it is sacred, tied to religious meaning.",
          {
            commonErrors: [
              "Only naming one sign.",
              "Signs unrelated to cultural restriction.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l31-c2-q12",
          "core",
          2,
          "Describe how to credit a cultural source in your artwork.",
          [
            [
              "technique",
              "Crediting sources",
              "Credit names the culture or artist and explains the inspiration.",
            ],
          ],
          [
            [
              "Name what to include such as the culture or artist name.",
              1,
              "M",
            ],
            [
              "Explain why crediting matters, e.g. respect and honesty.",
              1,
              "A",
            ],
          ],
          "Example: 'Pattern inspired by [culture]' label on the artwork or in the presentation.",
          {
            commonErrors: ["Credit without explanation.", "No credit at all."],
          },
        ),
        openQ(
          "pypa-u3-l31-c2-q13",
          "challenge",
          3,
          "Explain the difference between being 'inspired by' and 'copying' cultural art.",
          [
            [
              "comparison",
              "Inspired vs copying",
              "Inspiration borrows general ideas; copying reproduces specific protected elements.",
            ],
          ],
          [
            [
              "Being inspired uses broad ideas without copying symbols.",
              1,
              "M",
            ],
            ["Copying reproduces specific cultural elements directly.", 1, "M"],
            [
              "Conclude inspiration respects while copying may appropriate.",
              1,
              "A",
            ],
          ],
          "Inspiration borrows ideas respectfully; copying reproduces protected cultural elements.",
          {
            commonErrors: [
              "Thinking small changes make copying okay.",
              "Ignoring permission and meaning.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l31-c2-q14",
          "challenge",
          3,
          "Compare wearing a cultural costume for a respectful performance versus using sacred symbols as decoration.",
          [
            [
              "comparison",
              "Respectful use vs decoration",
              "Performances with context and permission respect meaning; decoration strips it.",
            ],
          ],
          [
            [
              "A respectful performance learns meaning and involves the community.",
              1,
              "M",
            ],
            [
              "Using sacred symbols as decoration removes their meaning.",
              1,
              "M",
            ],
            ["Conclude context and purpose determine respectfulness.", 1, "A"],
          ],
          "Respectful performance honours meaning; decorative misuse strips sacred symbols of context.",
          {
            commonErrors: [
              "Thinking any use is equally fine.",
              "Ignoring sacred meaning.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l31-c2-q15",
          "challenge",
          6,
          "Decide what to do when a cultural pattern inspires your class project.",
          [
            [
              "context",
              "Cultural borrowing decision",
              "Students must choose between borrowing, learning or creating original work.",
            ],
            [
              "skill",
              "Respectful decision-making",
              "Weigh permission, meaning and alternatives.",
            ],
          ],
          [
            ["a", "Name two respectful options.", 1, "M"],
            [
              "a",
              "Examples: ask the community for permission, or create an original pattern inspired by general ideas.",
              1,
              "A",
            ],
            ["b", "Explain one risk of copying the pattern directly.", 1, "M"],
            [
              "b",
              "Risk: it may be sacred, restricted, or misrepresent the culture.",
              1,
              "R",
            ],
            ["c", "Suggest how to show respect if you use it.", 1, "M"],
            [
              "c",
              "Example: credit the culture and explain the meaning accurately.",
              1,
              "A",
            ],
          ],
          "(a) Ask permission or create original work. (b) Sacred/restricted risk. (c) Credit and explain meaning.",
          {
            parts: [
              { label: "a", prompt: "Name two options.", marks: 2 },
              { label: "b", prompt: "Explain one risk.", marks: 2 },
              { label: "c", prompt: "Suggest respect action.", marks: 2 },
            ],
            commonErrors: ["Copying without asking.", "No credit or context."],
          },
        ),
        mcqQ(
          "pypa-u3-l31-c2-q16",
          "challenge",
          "Which is the safest respectful choice when inspired by a cultural pattern?",
          [
            ["a", "Copy it exactly as decoration"],
            ["b", "Create original art inspired by general ideas"],
            ["c", "Use it without telling anyone"],
            ["d", "Claim it as entirely your own"],
          ],
          "b",
          [
            [
              "principle",
              "Respectful creation",
              "Original work inspired by ideas avoids appropriating protected elements.",
            ],
          ],
          [
            [
              "Creating original work avoids copying sacred or restricted elements.",
              1,
              "B",
            ],
          ],
          "**(b)** Create original art inspired by general ideas",
          ["Thinking copying with slight changes is safe."],
        ),
      ],
    },
  ],
};
