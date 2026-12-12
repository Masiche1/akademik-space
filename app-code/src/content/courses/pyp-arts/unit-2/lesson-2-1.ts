import type { Lesson } from "../../../types.ts";
import { mcqQ, openQ } from "../helpers.ts";

export const lesson21: Lesson = {
  id: "pypa-u2-lesson-2-1",
  code: "2-1",
  title: "Looking at Art: Responding and Interpreting",
  goal: "I CAN observe artworks closely, identify visual elements and interpret possible meanings respectfully.",
  standards: [
    "PYP Arts: Visual arts",
    "PYP Arts: Responding",
    "PYP transdisciplinary theme: How We Express Ourselves",
  ],
  vocabulary: [
    {
      term: "Observation",
      definition: "Noticing details carefully before forming ideas.",
    },
    {
      term: "Interpretation",
      definition: "A personal explanation of what an artwork might mean.",
    },
    {
      term: "Focal point",
      definition:
        "The part of an artwork that draws the viewer's attention first.",
    },
    {
      term: "Composition",
      definition: "The arrangement of elements within an artwork.",
    },
    {
      term: "Context",
      definition:
        "The time, place and circumstances in which an artwork was made.",
    },
    {
      term: "Evidence",
      definition: "Visual details that support an interpretation.",
    },
  ],
  concepts: [
    {
      id: "pypa-u2-observation",
      title: "Observation and visual analysis",
      skill:
        "Observe artworks closely and describe elements, composition and focal points as evidence.",
      lesson: {
        sections: [
          {
            heading: "Look before you judge",
            body: "Good art discussion starts with **observation**: What do I see? Where is the focal point? What lines, shapes, colours and textures are used? Observations are facts; interpretations are ideas. Keeping them separate helps us discuss respectfully.",
          },
          {
            heading: "Composition guides the eye",
            body: "Artists arrange elements to guide attention. A large shape, bright colour or central placement may become the focal point. Negative space, balance and contrast affect how we move through an artwork.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypa-u2-l21-c1-q1",
          "foundation",
          "What should you do first when looking at an artwork?",
          [
            ["a", "Decide if you like it"],
            ["b", "Observe details carefully"],
            ["c", "Guess the artist's age"],
            ["d", "Ignore small parts"],
          ],
          "b",
          [
            [
              "technique",
              "Observation",
              "Careful observation comes before judgement or interpretation.",
            ],
          ],
          [
            [
              "Observation means noticing details before deciding meaning or liking.",
              1,
              "B",
            ],
          ],
          "**(b)** Observe details carefully",
          ["Judging before observing."],
        ),
        openQ(
          "pypa-u2-l21-c1-q2",
          "core",
          2,
          "Name two visual details you could observe in an artwork.",
          [
            [
              "skill",
              "Visual observation",
              "Details include lines, shapes, colours, textures and composition.",
            ],
          ],
          [
            ["Name one detail such as colour or shape.", 1, "M"],
            ["Name a second detail such as line or focal point.", 1, "A"],
          ],
          "Examples: bright colours, central figure, wavy lines, rough texture, empty space.",
          {
            commonErrors: [
              "Giving opinions instead of observations.",
              "Only naming one detail.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l21-c1-q3",
          "challenge",
          3,
          "Explain how a focal point affects how viewers respond to art.",
          [
            [
              "principle",
              "Focal point",
              "The focal point directs attention and suggests what matters most.",
            ],
          ],
          [
            ["The focal point is where the eye lands first.", 1, "M"],
            ["It may signal the main subject or emotional centre.", 1, "M"],
            ["Conclude that composition shapes interpretation.", 1, "A"],
          ],
          "A focal point directs attention and helps viewers identify what the artist wants them to notice.",
          {
            commonErrors: [
              "Ignoring composition.",
              "Saying all parts are equally important.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l21-c1-q4",
          "challenge",
          6,
          "Analyse the artwork description and answer the questions.",
          [
            [
              "context",
              "Artwork analysis",
              "Use observed details to support an interpretation.",
            ],
            [
              "skill",
              "Visual evidence",
              "Interpretations should link to elements and composition.",
            ],
          ],
          [
            ["a", "Identify the likely focal point.", 1, "M"],
            ["a", "Answer: the large red circle.", 1, "A"],
            ["b", "Name two visual elements used.", 1, "M"],
            [
              "b",
              "Examples: circle, triangles, red, blue, white space.",
              1,
              "R",
            ],
            [
              "c",
              "Suggest one possible meaning and the evidence for it.",
              1,
              "M",
            ],
            [
              "c",
              "Example: the red circle may represent importance because it dominates the centre.",
              1,
              "A",
            ],
          ],
          "(a) Red circle. (b) Circle, triangles, colours, space. (c) Red circle may be important; evidence: size/centrality.",
          {
            extract: {
              title: "Artwork description",
              author: "Written for Akademik Space",
              text: "A large red circle sits at the centre, surrounded by small blue triangles and lots of empty white space.",
            },
            parts: [
              { label: "a", prompt: "Identify the focal point.", marks: 2 },
              { label: "b", prompt: "Name two elements.", marks: 2 },
              {
                label: "c",
                prompt: "Suggest one meaning with evidence.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Ignoring the focal point.",
              "Interpretation without visual evidence.",
            ],
          },
        ),
        mcqQ(
          "pypa-u2-l21-c1-q5",
          "foundation",
          "What is the difference between an observation and an interpretation?",
          [
            ["a", "They mean the same thing"],
            [
              "b",
              "Observation is what you see; interpretation is what you think it means",
            ],
            ["c", "Observation is always wrong"],
            ["d", "Interpretation is only about colour"],
          ],
          "b",
          [
            [
              "definition",
              "Observation vs interpretation",
              "Observations are facts about what is visible; interpretations are ideas about meaning.",
            ],
          ],
          [
            [
              "Observation = details seen; interpretation = meaning suggested.",
              1,
              "B",
            ],
          ],
          "**(b)** Observation is what you see; interpretation is what you think it means",
          ["Confusing facts with opinions."],
        ),
        mcqQ(
          "pypa-u2-l21-c1-q6",
          "foundation",
          "Which statement is an observation rather than an interpretation?",
          [
            ["a", "The painting feels lonely"],
            ["b", "The painting has a large blue circle"],
            ["c", "The artist is sad"],
            ["d", "The circle means hope"],
          ],
          "b",
          [
            [
              "technique",
              "Observation",
              "Observations describe visible details without guessing meaning.",
            ],
          ],
          [
            [
              "Describing the blue circle is a fact; 'lonely' and 'hope' are interpretations.",
              1,
              "B",
            ],
          ],
          "**(b)** The painting has a large blue circle",
          ["Giving opinions instead of facts."],
        ),
        mcqQ(
          "pypa-u2-l21-c1-q7",
          "core",
          "Why is negative space (empty space) important in composition?",
          [
            ["a", "It wastes paper"],
            ["b", "It gives the eye rest and balances the elements"],
            ["c", "It hides mistakes"],
            ["d", "It makes art look unfinished"],
          ],
          "b",
          [
            [
              "principle",
              "Negative space",
              "Empty space balances elements and guides where the eye rests.",
            ],
          ],
          [
            [
              "Negative space balances busy areas and gives the eye rest.",
              1,
              "B",
            ],
          ],
          "**(b)** It gives the eye rest and balances the elements",
          ["Thinking empty space is wasted space."],
        ),
        mcqQ(
          "pypa-u2-l21-c1-q8",
          "core",
          "What does 'composition' mean when looking at art?",
          [
            ["a", "The price of the artwork"],
            ["b", "How the elements are arranged in the artwork"],
            ["c", "The artist's age"],
            ["d", "The type of paint used"],
          ],
          "b",
          [
            [
              "definition",
              "Composition",
              "Composition is the arrangement of elements within an artwork.",
            ],
          ],
          [
            [
              "Composition is about arrangement, not price or materials.",
              1,
              "B",
            ],
          ],
          "**(b)** How the elements are arranged in the artwork",
          ["Confusing composition with materials or value."],
        ),
        mcqQ(
          "pypa-u2-l21-c1-q9",
          "challenge",
          "Why might an artist place the main subject off-centre?",
          [
            ["a", "To make the artwork look unfinished"],
            ["b", "To create visual interest and balance"],
            ["c", "To hide the subject"],
            ["d", "Because the centre is forbidden"],
          ],
          "b",
          [
            [
              "principle",
              "Focal placement",
              "Off-centre placement can create balance, movement and visual interest.",
            ],
          ],
          [
            [
              "Off-centre subjects create dynamic balance and interest.",
              1,
              "B",
            ],
          ],
          "**(b)** To create visual interest and balance",
          ["Assuming centre is always best."],
        ),
        {
          id: "pypa-u2-l21-c1-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A drawing shows 5 people and 4 animals. (a) How many living things are shown in total? (b) How many more people than animals are there?",
          response: {
            type: "numeric",
            parts: [
              { label: "Total living things", answer: 9 },
              { label: "People minus animals", answer: 1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Counting figures",
                statement:
                  "Totals combine groups; differences compare group sizes.",
              },
            ],
            steps: [
              {
                reasoning: "Add people and animals: 5 + 4 = 9.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Subtract animals from people: 5 - 4 = 1.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 9 (b) 1",
            commonErrors: [
              "Adding for the difference question.",
              "Miscounting the groups.",
            ],
          },
        },
        openQ(
          "pypa-u2-l21-c1-q11",
          "core",
          2,
          "Name two questions you could ask when observing an artwork before interpreting it.",
          [
            [
              "skill",
              "Observation questions",
              "Good questions focus on visible details: what, where, how many, what colours.",
            ],
          ],
          [
            ["Name one question such as 'What is the focal point?'.", 1, "M"],
            [
              "Name a second such as 'What colours are used?' or 'Where is the action?'.",
              1,
              "A",
            ],
          ],
          "Examples: 'What do I see first?', 'What colours dominate?', 'How many figures are there?', 'Where is the focal point?'",
          {
            commonErrors: [
              "Asking meaning questions before observing.",
              "Only naming one question.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l21-c1-q12",
          "core",
          2,
          "Describe how contrast can guide a viewer's eye in an artwork.",
          [
            [
              "principle",
              "Contrast",
              "Contrast between light/dark, colour or size draws attention to important parts.",
            ],
          ],
          [
            ["Contrast makes one area stand out, e.g. bright on dark.", 1, "M"],
            ["The eye is drawn to the contrasting area first.", 1, "A"],
          ],
          "Contrast highlights the focal area — e.g. a bright figure against a dark background draws the eye first.",
          {
            commonErrors: [
              "Thinking contrast is only about colour.",
              "Not linking contrast to attention.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l21-c1-q13",
          "challenge",
          3,
          "Explain why observations should come before interpretations when discussing art.",
          [
            [
              "principle",
              "Observation before interpretation",
              "Facts ground discussion; interpretations without evidence can be unfair guesses.",
            ],
          ],
          [
            ["Observations give everyone the same starting facts.", 1, "M"],
            ["Interpretations need evidence from those observations.", 1, "M"],
            [
              "Conclude that observing first makes discussion fair and meaningful.",
              1,
              "A",
            ],
          ],
          "Observations provide shared evidence; interpretations built on them are more respectful and convincing.",
          {
            commonErrors: [
              "Jumping straight to opinions.",
              "Treating interpretations as facts.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l21-c1-q14",
          "challenge",
          3,
          "Compare a crowded artwork and a minimal artwork. How might each affect the viewer?",
          [
            [
              "comparison",
              "Crowded vs minimal",
              "Crowded works offer many details; minimal works offer calm focus.",
            ],
          ],
          [
            [
              "Crowded art gives viewers lots to discover but may feel busy.",
              1,
              "M",
            ],
            [
              "Minimal art feels calm and focused, highlighting few elements.",
              1,
              "M",
            ],
            [
              "Conclude both can be powerful depending on the artist's goal.",
              1,
              "A",
            ],
          ],
          "Crowded art invites exploration; minimal art offers calm focus — both serve different purposes.",
          {
            commonErrors: [
              "Saying one style is always better.",
              "Ignoring effect on the viewer.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l21-c1-q15",
          "challenge",
          6,
          "Describe an imaginary artwork: identify its focal point, two elements used, and one possible meaning with evidence.",
          [
            [
              "skill",
              "Visual analysis",
              "Analysis links observations (focal point, elements) to interpretation with evidence.",
            ],
            [
              "context",
              "Imaginary artwork",
              "The description should be detailed enough to analyse.",
            ],
          ],
          [
            ["a", "Describe the artwork and name its focal point.", 1, "M"],
            [
              "a",
              "Example: a lighthouse on a cliff is the largest and central element.",
              1,
              "A",
            ],
            ["b", "Name two visual elements used.", 1, "M"],
            [
              "b",
              "Examples: blue sea, white lighthouse, wavy lines, grey sky.",
              1,
              "R",
            ],
            ["c", "Suggest one possible meaning with evidence.", 1, "M"],
            [
              "c",
              "Example: the lighthouse may mean safety because it stands tall and bright.",
              1,
              "A",
            ],
          ],
          "(a) Lighthouse focal point. (b) Blue, white, wavy lines, grey. (c) Safety because it is tall and bright.",
          {
            parts: [
              {
                label: "a",
                prompt: "Describe and name focal point.",
                marks: 2,
              },
              { label: "b", prompt: "Name two elements.", marks: 2 },
              {
                label: "c",
                prompt: "Suggest meaning with evidence.",
                marks: 2,
              },
            ],
            commonErrors: [
              "No clear focal point.",
              "Interpretation without visual evidence.",
            ],
          },
        ),
        mcqQ(
          "pypa-u2-l21-c1-q16",
          "challenge",
          "Which detail is most likely to be the focal point of an artwork?",
          [
            ["a", "A tiny detail in the corner"],
            ["b", "The largest, brightest element near the centre"],
            ["c", "A faded background shape"],
            ["d", "The signature in the corner"],
          ],
          "b",
          [
            [
              "principle",
              "Focal point",
              "Size, brightness, colour and central placement draw the eye first.",
            ],
          ],
          [
            [
              "Large, bright, central elements attract attention first.",
              1,
              "B",
            ],
          ],
          "**(b)** The largest, brightest element near the centre",
          ["Ignoring what attracts the eye."],
        ),
      ],
    },
    {
      id: "pypa-u2-interpretation",
      title: "Interpretation and context",
      skill:
        "Interpret possible meanings in art and explain how context, culture and audience shape understanding.",
      lesson: {
        sections: [
          {
            heading: "Art can mean more than one thing",
            body: "Viewers bring their own experiences to art, so interpretations can differ. An artwork may suggest joy, sadness, conflict or hope. Strong interpretations use evidence from the artwork and acknowledge that more than one reading is possible.",
          },
          {
            heading: "Context changes meaning",
            body: "The same image may mean different things in different cultures or times. A symbol familiar in one place may be unknown elsewhere. Learning about the artist, audience and historical context helps us understand why an artwork was made.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypa-u2-l21-c2-q1",
          "foundation",
          "What is an interpretation of art?",
          [
            ["a", "A guess with no evidence"],
            ["b", "A personal explanation of possible meaning"],
            ["c", "The price of an artwork"],
            ["d", "A list of materials only"],
          ],
          "b",
          [
            [
              "definition",
              "Interpretation",
              "An interpretation explains what an artwork might mean.",
            ],
          ],
          [
            [
              "Interpretation is an explanation of meaning, not just materials or price.",
              1,
              "B",
            ],
          ],
          "**(b)** A personal explanation of possible meaning",
          ["Confusing interpretation with observation or fact."],
        ),
        openQ(
          "pypa-u2-l21-c2-q2",
          "core",
          2,
          "Explain why two people might interpret the same artwork differently.",
          [
            [
              "principle",
              "Subjective meaning",
              "Viewers bring different experiences, cultures and emotions to art.",
            ],
          ],
          [
            ["People have different backgrounds and experiences.", 1, "M"],
            [
              "They may notice different details or connect to different memories.",
              1,
              "A",
            ],
          ],
          "Different viewers notice different details and connect art to different experiences, so meanings can vary.",
          {
            commonErrors: [
              "Saying one interpretation is always right.",
              "Ignoring personal experience.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l21-c2-q3",
          "challenge",
          3,
          "Explain how context can change the meaning of an artwork.",
          [
            [
              "principle",
              "Context",
              "Time, place, culture and audience shape how symbols and images are understood.",
            ],
          ],
          [
            [
              "A symbol may mean one thing in one culture and another elsewhere.",
              1,
              "M",
            ],
            [
              "Historical events or audience expectations can change interpretation.",
              1,
              "M",
            ],
            ["Conclude that context helps explain intended meaning.", 1, "A"],
          ],
          "Context changes meaning because symbols, histories and audiences differ across cultures and times.",
          {
            commonErrors: [
              "Treating meaning as universal.",
              "Ignoring audience or culture.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l21-c2-q4",
          "challenge",
          6,
          "Compare two interpretations of a mural showing a broken bridge.",
          [
            [
              "context",
              "Multiple interpretations",
              "One may see conflict, another hope or connection.",
            ],
            [
              "skill",
              "Evidence-based interpretation",
              "Each interpretation should use visual details.",
            ],
          ],
          [
            ["a", "Give one possible interpretation.", 1, "M"],
            [
              "a",
              "Example: broken bridge shows separation or conflict.",
              1,
              "A",
            ],
            ["b", "Give a different possible interpretation.", 1, "M"],
            ["b", "Example: rebuilding or reconnecting shows hope.", 1, "R"],
            [
              "c",
              "Explain what evidence supports each interpretation.",
              1,
              "M",
            ],
            [
              "c",
              "Broken parts suggest conflict; rebuilding plans suggest hope.",
              1,
              "A",
            ],
          ],
          "(a) Conflict/separation. (b) Hope/reconnection. (c) Broken parts vs rebuilding plans.",
          {
            parts: [
              { label: "a", prompt: "Give one interpretation.", marks: 2 },
              {
                label: "b",
                prompt: "Give a different interpretation.",
                marks: 2,
              },
              { label: "c", prompt: "Support each with evidence.", marks: 2 },
            ],
            commonErrors: [
              "Only one interpretation allowed.",
              "Interpretations without visual evidence.",
            ],
          },
        ),
        mcqQ(
          "pypa-u2-l21-c2-q5",
          "foundation",
          "What should a strong interpretation of art include?",
          [
            ["a", "A guess with no reasons"],
            ["b", "A possible meaning supported by visual details"],
            ["c", "Only the artist's price"],
            ["d", "A list of materials"],
          ],
          "b",
          [
            [
              "definition",
              "Interpretation",
              "A strong interpretation suggests meaning and links it to observed details.",
            ],
          ],
          [
            [
              "Good interpretations connect meaning to evidence from the artwork.",
              1,
              "B",
            ],
          ],
          "**(b)** A possible meaning supported by visual details",
          ["Offering opinions without evidence."],
        ),
        mcqQ(
          "pypa-u2-l21-c2-q6",
          "foundation",
          "What is 'context' in art?",
          [
            ["a", "The frame around a painting"],
            ["b", "The time, place and circumstances in which art was made"],
            ["c", "The price of the artwork"],
            ["d", "The artist's signature"],
          ],
          "b",
          [
            [
              "definition",
              "Context",
              "Context includes the time, place, culture and audience around an artwork.",
            ],
          ],
          [
            [
              "Context is the circumstances of creation and viewing, not physical details.",
              1,
              "B",
            ],
          ],
          "**(b)** The time, place and circumstances in which art was made",
          ["Confusing context with physical attributes."],
        ),
        mcqQ(
          "pypa-u2-l21-c2-q7",
          "core",
          "Why can two people interpret the same artwork differently?",
          [
            ["a", "One of them is always wrong"],
            ["b", "Viewers bring different experiences, cultures and emotions"],
            ["c", "Art changes when viewed"],
            ["d", "Only experts can interpret"],
          ],
          "b",
          [
            [
              "principle",
              "Subjective meaning",
              "Viewers' backgrounds shape what they notice and feel in art.",
            ],
          ],
          [
            [
              "Different experiences lead to different readings of the same artwork.",
              1,
              "B",
            ],
          ],
          "**(b)** Viewers bring different experiences, cultures and emotions",
          ["Thinking one interpretation is always correct."],
        ),
        mcqQ(
          "pypa-u2-l21-c2-q8",
          "core",
          "What is a 'symbol' in art?",
          [
            ["a", "A type of frame"],
            ["b", "An image or object that carries meaning"],
            ["c", "A painting technique"],
            ["d", "The artist's name"],
          ],
          "b",
          [
            [
              "definition",
              "Symbol",
              "A symbol is an image, object or gesture that represents an idea or meaning.",
            ],
          ],
          [["Symbols stand for ideas; a dove might symbolise peace.", 1, "B"]],
          "**(b)** An image or object that carries meaning",
          ["Confusing symbols with decoration."],
        ),
        mcqQ(
          "pypa-u2-l21-c2-q9",
          "challenge",
          "Why might an artist's intended meaning differ from what a viewer interprets?",
          [
            ["a", "The viewer is always wrong"],
            [
              "b",
              "Viewers bring their own experiences and may notice different details",
            ],
            ["c", "Art is never meant to be understood"],
            ["d", "Artists never have intentions"],
          ],
          "b",
          [
            [
              "principle",
              "Intention vs interpretation",
              "Artists intend meanings, but viewers interpret through their own lens.",
            ],
          ],
          [
            [
              "Personal experiences can lead viewers to different, equally valid readings.",
              1,
              "B",
            ],
          ],
          "**(b)** Viewers bring their own experiences and may notice different details",
          ["Assuming artist intent and viewer meaning are identical."],
        ),
        {
          id: "pypa-u2-l21-c2-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A class discusses 3 interpretations of a painting. 2 interpretations are supported by visual evidence and 1 is not. (a) How many interpretations are evidence-based? (b) How many interpretations were discussed in total?",
          response: {
            type: "numeric",
            parts: [
              { label: "Evidence-based", answer: 2 },
              { label: "Total discussed", answer: 3 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Evidence-based interpretation",
                statement:
                  "An interpretation is stronger when supported by details visible in the artwork.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read how many interpretations have visual evidence: 2.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Read the total number of interpretations discussed: 3.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 2 (b) 3",
            commonErrors: [
              "Swapping the two answers.",
              "Guessing instead of reading the details.",
            ],
          },
        },
        openQ(
          "pypa-u2-l21-c2-q11",
          "core",
          2,
          "Name two kinds of context that can change the meaning of an artwork.",
          [
            [
              "context",
              "Context types",
              "Cultural, historical, social and audience contexts all shape meaning.",
            ],
          ],
          [
            ["Name one context such as culture or history.", 1, "M"],
            [
              "Name a second such as the audience or the artist's life.",
              1,
              "A",
            ],
          ],
          "Examples: culture, historical period, the audience, the artist's experiences, the place it is shown.",
          {
            commonErrors: [
              "Only naming one context.",
              "Naming elements instead of contexts.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l21-c2-q12",
          "core",
          2,
          "Describe how you could check whether your interpretation of an artwork is reasonable.",
          [
            [
              "skill",
              "Evaluating interpretation",
              "Reasonable interpretations are supported by visual details and acknowledge other views.",
            ],
          ],
          [
            ["Check that details in the artwork support your idea.", 1, "M"],
            ["Consider whether another interpretation could also fit.", 1, "A"],
          ],
          "Ask: does the artwork show evidence for this? Could someone see it differently?",
          {
            commonErrors: [
              "Treating one reading as the only correct one.",
              "Ignoring visual evidence.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l21-c2-q13",
          "challenge",
          3,
          "Explain why respecting multiple interpretations is important in art.",
          [
            [
              "principle",
              "Multiple interpretations",
              "Art can carry many valid meanings; respect keeps discussion open and fair.",
            ],
          ],
          [
            ["Different viewers bring different experiences to art.", 1, "M"],
            [
              "Respecting others' readings avoids dismissing valid perspectives.",
              1,
              "M",
            ],
            [
              "Conclude that open interpretation enriches everyone's understanding.",
              1,
              "A",
            ],
          ],
          "Multiple valid interpretations exist; respecting them keeps art discussion inclusive and deeper.",
          {
            commonErrors: [
              "Insisting only one meaning is right.",
              "Ignoring others' perspectives.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l21-c2-q14",
          "challenge",
          3,
          "Compare how a child and an adult might interpret a picture of a storm.",
          [
            [
              "comparison",
              "Different viewers",
              "Age and experience change what viewers notice and feel.",
            ],
          ],
          [
            ["A child might focus on excitement or fear of thunder.", 1, "M"],
            ["An adult might consider danger, nature or symbolism.", 1, "M"],
            [
              "Conclude both readings are shaped by experience and can be valid.",
              1,
              "A",
            ],
          ],
          "Children may see excitement or fear; adults may see danger or symbolism — experience shapes meaning.",
          {
            commonErrors: [
              "Saying one viewer is wrong.",
              "Ignoring how experience changes perception.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l21-c2-q15",
          "challenge",
          6,
          "Interpret this artwork description: a broken vase with flowers growing from the cracks.",
          [
            [
              "context",
              "Artwork interpretation",
              "The image combines breakage and growth — possible meanings include resilience or renewal.",
            ],
            [
              "skill",
              "Evidence-based interpretation",
              "Use visible details to support readings.",
            ],
          ],
          [
            ["a", "Give one possible interpretation.", 1, "M"],
            [
              "a",
              "Example: the flowers show life and hope growing despite damage.",
              1,
              "A",
            ],
            ["b", "Give a different possible interpretation.", 1, "M"],
            ["b", "Example: the broken vase shows loss or sadness.", 1, "R"],
            ["c", "Explain the evidence for each interpretation.", 1, "M"],
            ["c", "Flowers = growth/hope; cracks = damage/loss.", 1, "A"],
          ],
          "(a) Hope growing despite damage. (b) Loss or sadness. (c) Flowers show growth; cracks show damage.",
          {
            extract: {
              title: "Artwork description",
              author: "Written for Akademik Space",
              text: "A broken vase sits on a table. Flowers are growing from the cracks, reaching upward.",
            },
            parts: [
              { label: "a", prompt: "Give one interpretation.", marks: 2 },
              {
                label: "b",
                prompt: "Give a different interpretation.",
                marks: 2,
              },
              { label: "c", prompt: "Support each with evidence.", marks: 2 },
            ],
            commonErrors: [
              "Only one interpretation allowed.",
              "Ignoring the visual details.",
            ],
          },
        ),
        mcqQ(
          "pypa-u2-l21-c2-q16",
          "challenge",
          "Which statement shows the best cultural awareness when viewing art?",
          [
            ["a", "This symbol means the same thing everywhere"],
            [
              "b",
              "This symbol may mean something different in other cultures, so I should learn its context",
            ],
            ["c", "I can judge the art without knowing anything about it"],
            ["d", "Cultural meaning does not matter"],
          ],
          "b",
          [
            [
              "principle",
              "Intercultural understanding",
              "Symbols carry culture-specific meanings; learning context prevents misunderstanding.",
            ],
          ],
          [
            [
              "Acknowledging cultural difference and seeking context shows awareness.",
              1,
              "B",
            ],
          ],
          "**(b)** This symbol may mean something different in other cultures, so I should learn its context",
          ["Assuming meaning is universal."],
        ),
      ],
    },
  ],
};
