import type { Lesson } from "../../../types.ts";
import { mcqQ, openQ } from "../helpers.ts";

export const lesson11: Lesson = {
  id: "pypa-u1-lesson-1-1",
  code: "1-1",
  title: "Visual Art: Elements and Techniques",
  goal: "I CAN use lines, shapes, colours and textures to create and describe visual artworks.",
  standards: [
    "PYP Arts: Visual arts",
    "PYP Arts: Creating",
    "PYP transdisciplinary theme: How We Express Ourselves",
  ],
  vocabulary: [
    {
      term: "Line",
      definition: "A mark that can show shape, movement or direction.",
    },
    {
      term: "Shape",
      definition: "A flat enclosed area made by lines or colour.",
    },
    {
      term: "Colour",
      definition:
        "The visual quality produced by light, including hue, value and intensity.",
    },
    {
      term: "Texture",
      definition:
        "How a surface looks or feels, such as rough, smooth or bumpy.",
    },
    {
      term: "Composition",
      definition: "The arrangement of elements in an artwork.",
    },
    { term: "Technique", definition: "A way of using materials to make art." },
  ],
  concepts: [
    {
      id: "pypa-u1-visual-elements",
      title: "Visual elements",
      skill:
        "Identify and use line, shape, colour and texture to communicate ideas in visual art.",
      lesson: {
        sections: [
          {
            heading: "Building blocks of art",
            body: "Artists use **elements** as building blocks. Lines can be straight, wavy or zigzag; shapes can be circles, squares or freeforms; colours can be warm or cool; textures can look soft or rough. Choices combine to create meaning.",
          },
          {
            heading: "Elements communicate",
            body: "A jagged line may feel angry; a curved line may feel calm. Bright colours can feel energetic, while muted colours can feel quiet. Artists decide what feeling or idea they want before choosing elements.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypa-u1-l11-c1-q1",
          "foundation",
          "Which element is made by a continuous mark?",
          [
            ["a", "Texture"],
            ["b", "Line"],
            ["c", "Colour"],
            ["d", "Value"],
          ],
          "b",
          [
            [
              "definition",
              "Line",
              "A line is a mark that can show direction, shape or movement.",
            ],
          ],
          [
            [
              "A continuous mark is a line; texture, colour and value are other elements.",
              1,
              "B",
            ],
          ],
          "**(b)** Line",
          ["Confusing line with other visual elements."],
        ),
        openQ(
          "pypa-u1-l11-c1-q2",
          "core",
          2,
          "Describe how two different lines could show two different moods.",
          [
            [
              "technique",
              "Line and mood",
              "Line quality affects emotional response.",
            ],
          ],
          [
            [
              "Name a line type such as wavy for calm or zigzag for energy.",
              1,
              "M",
            ],
            ["Explain the mood each suggests.", 1, "A"],
          ],
          "Example: smooth curves feel gentle; sharp zigzags feel exciting or tense.",
          {
            commonErrors: [
              "Naming lines without moods.",
              "Using only one line type.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l11-c1-q3",
          "challenge",
          3,
          "Explain how colour can change the meaning of an artwork.",
          [
            [
              "principle",
              "Colour meaning",
              "Colour choices affect mood, focus and cultural associations.",
            ],
            [
              "context",
              "Example",
              "Red may signal danger or celebration; blue may feel calm or cold.",
            ],
          ],
          [
            ["Warm colours often feel energetic or urgent.", 1, "M"],
            ["Cool colours often feel calm or distant.", 1, "M"],
            [
              "Conclude that colour choice supports the artist's message.",
              1,
              "A",
            ],
          ],
          "Colour changes mood and meaning; warm colours energise while cool colours calm.",
          {
            commonErrors: [
              "Treating colour as decoration only.",
              "Ignoring cultural or contextual meaning.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l11-c1-q4",
          "challenge",
          6,
          "Design a poster for a school fair using visual elements.",
          [
            [
              "skill",
              "Composition",
              "A strong poster uses elements deliberately to attract attention and communicate.",
            ],
            [
              "context",
              "School fair",
              "The design should feel festive, clear and welcoming.",
            ],
          ],
          [
            ["a", "Name two visual elements you would use.", 1, "M"],
            [
              "a",
              "Examples: bold lines, bright colours, shapes, texture.",
              1,
              "A",
            ],
            [
              "b",
              "Explain how each element supports the fair's message.",
              1,
              "M",
            ],
            [
              "b",
              "Bright colours and dynamic shapes suggest energy and fun.",
              1,
              "R",
            ],
            ["c", "Suggest one improvement and explain why it helps.", 1, "M"],
            [
              "c",
              "Example: add a clear focal point or leave space around text for readability.",
              1,
              "A",
            ],
          ],
          "(a) Lines/colours/shapes. (b) They create energy and clarity. (c) Add focal point or spacing.",
          {
            parts: [
              { label: "a", prompt: "Name two elements.", marks: 2 },
              { label: "b", prompt: "Explain their effect.", marks: 2 },
              { label: "c", prompt: "Suggest one improvement.", marks: 2 },
            ],
            commonErrors: [
              "Listing elements without purpose.",
              "Overcrowding the design.",
            ],
          },
        ),
        mcqQ(
          "pypa-u1-l11-c1-q5",
          "foundation",
          "Which colour is usually described as warm?",
          [
            ["a", "Red"],
            ["b", "Blue"],
            ["c", "Green"],
            ["d", "Purple"],
          ],
          "a",
          [
            [
              "definition",
              "Warm colours",
              "Warm colours such as red, orange and yellow often feel energetic.",
            ],
          ],
          [["Warm colours include red, orange and yellow.", 1, "B"]],
          "**(a)** Red",
          ["Confusing warm colours with cool colours."],
        ),
        mcqQ(
          "pypa-u1-l11-c1-q6",
          "foundation",
          "Which texture would feel bumpy and rough to the touch?",
          [
            ["a", "Smooth silk"],
            ["b", "Rough sandpaper"],
            ["c", "Flat glass"],
            ["d", "Soft cotton"],
          ],
          "b",
          [
            [
              "definition",
              "Texture",
              "Texture describes how a surface looks or feels, such as rough or smooth.",
            ],
          ],
          [
            [
              "Sandpaper feels rough and bumpy; silk, glass and cotton feel smooth.",
              1,
              "B",
            ],
          ],
          "**(b)** Rough sandpaper",
          ["Confusing visual texture with colour."],
        ),
        mcqQ(
          "pypa-u1-l11-c1-q7",
          "core",
          "A zigzag line most often suggests which mood?",
          [
            ["a", "Calm"],
            ["b", "Sleepy"],
            ["c", "Excited or tense"],
            ["d", "Sad"],
          ],
          "c",
          [
            [
              "principle",
              "Line and mood",
              "Sharp, jagged lines often suggest energy, excitement or tension.",
            ],
          ],
          [
            [
              "Zigzag lines are sharp and energetic, suggesting excitement or tension.",
              1,
              "B",
            ],
          ],
          "**(c)** Excited or tense",
          ["Assuming all lines suggest the same mood."],
        ),
        mcqQ(
          "pypa-u1-l11-c1-q8",
          "core",
          "Which term describes how the parts of an artwork are arranged?",
          [
            ["a", "Colour"],
            ["b", "Line"],
            ["c", "Composition"],
            ["d", "Texture"],
          ],
          "c",
          [
            [
              "definition",
              "Composition",
              "Composition is the arrangement of elements within an artwork.",
            ],
          ],
          [
            [
              "Composition is the arrangement; colour, line and texture are elements.",
              1,
              "B",
            ],
          ],
          "**(c)** Composition",
          ["Confusing an element with the arrangement of elements."],
        ),
        mcqQ(
          "pypa-u1-l11-c1-q9",
          "challenge",
          "An artist wants a calm, peaceful mood. Which colour choice fits best?",
          [
            ["a", "Bright red and orange"],
            ["b", "Dark green and soft blue"],
            ["c", "Neon yellow and pink"],
            ["d", "Black and grey"],
          ],
          "b",
          [
            [
              "principle",
              "Colour meaning",
              "Cool, muted colours often create calm feelings.",
            ],
          ],
          [
            [
              "Cool colours like green and blue feel calm; bright warm colours feel energetic.",
              1,
              "B",
            ],
          ],
          "**(b)** Dark green and soft blue",
          ["Choosing colours without considering mood."],
        ),
        {
          id: "pypa-u1-l11-c1-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A drawing shows 4 circles, 2 squares and 3 triangles. (a) How many squares are there? (b) How many shapes are there in total?",
          response: {
            type: "numeric",
            parts: [
              { label: "Squares", answer: 2 },
              { label: "Total shapes", answer: 9 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Counting elements",
                statement:
                  "Counting means finding how many of each element is shown, then combining the totals.",
              },
            ],
            steps: [
              {
                reasoning: "Count the squares in the drawing.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Add all shapes: 4 + 2 + 3 = 9.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 2 (b) 9",
            commonErrors: [
              "Forgetting to add all three shape types.",
              "Miscounting one shape type.",
            ],
          },
        },
        openQ(
          "pypa-u1-l11-c1-q11",
          "core",
          2,
          "Name two ways texture can be created in a collage.",
          [
            [
              "technique",
              "Texture in collage",
              "Torn edges, overlapping paper, fabric and textured materials create texture.",
            ],
          ],
          [
            [
              "Name one way such as tearing paper edges or adding fabric.",
              1,
              "M",
            ],
            [
              "Name a second way such as overlapping layers or using rough materials.",
              1,
              "A",
            ],
          ],
          "Examples: torn paper edges, fabric scraps, corrugated cardboard, overlapping layers.",
          {
            commonErrors: [
              "Naming only one way.",
              "Confusing texture with colour.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l11-c1-q12",
          "core",
          2,
          "Name two warm colours and two cool colours.",
          [
            [
              "definition",
              "Warm and cool colours",
              "Warm colours include red, orange and yellow; cool colours include blue, green and purple.",
            ],
          ],
          [
            ["Give two warm colours such as red and orange.", 1, "M"],
            ["Give two cool colours such as blue and green.", 1, "A"],
          ],
          "Warm: red, orange, yellow. Cool: blue, green, purple.",
          {
            commonErrors: [
              "Mixing warm and cool lists.",
              "Naming only one colour per group.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l11-c1-q13",
          "challenge",
          3,
          "Explain how lines can show movement in an artwork.",
          [
            [
              "principle",
              "Line and movement",
              "The direction and shape of lines can suggest motion, such as diagonal lines suggesting speed.",
            ],
          ],
          [
            [
              "Lines have direction, such as horizontal, vertical or diagonal.",
              1,
              "M",
            ],
            [
              "Curved or diagonal lines can suggest movement or energy.",
              1,
              "M",
            ],
            [
              "Conclude that line choice guides how viewers feel movement.",
              1,
              "A",
            ],
          ],
          "Lines suggest movement through direction and shape; diagonals and curves feel dynamic.",
          {
            commonErrors: [
              "Describing lines without linking to movement.",
              "Ignoring line direction.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l11-c1-q14",
          "challenge",
          3,
          "Compare using bright colours and muted colours for a birthday poster.",
          [
            [
              "comparison",
              "Colour intensity",
              "Bright colours attract attention and feel energetic; muted colours feel calm and subtle.",
            ],
          ],
          [
            [
              "Bright colours grab attention, which suits a celebration.",
              1,
              "M",
            ],
            [
              "Muted colours feel calmer and may be less exciting for a party.",
              1,
              "M",
            ],
            [
              "Conclude bright colours better fit a birthday poster's mood.",
              1,
              "A",
            ],
          ],
          "Bright colours attract attention and match the excitement; muted colours would feel too calm.",
          {
            commonErrors: [
              "Treating colour choice as only decorative.",
              "Not linking colour to purpose.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l11-c1-q15",
          "challenge",
          6,
          "Design a book cover for a story about a friendly dragon.",
          [
            [
              "skill",
              "Composition",
              "A strong cover uses elements deliberately to communicate the story.",
            ],
            [
              "context",
              "Friendly dragon",
              "The design should feel warm and inviting, not scary.",
            ],
          ],
          [
            ["a", "Name two visual elements you would use.", 1, "M"],
            [
              "a",
              "Examples: curved lines, warm colours, round shapes, soft texture.",
              1,
              "A",
            ],
            [
              "b",
              "Explain how each element supports the 'friendly' idea.",
              1,
              "M",
            ],
            [
              "b",
              "Curved lines and warm colours suggest gentleness; round shapes feel safe.",
              1,
              "R",
            ],
            ["c", "Suggest one improvement and explain why it helps.", 1, "M"],
            [
              "c",
              "Example: add the dragon's smile as the focal point so viewers see friendliness first.",
              1,
              "A",
            ],
          ],
          "(a) Curved lines, warm colours. (b) They suggest gentleness. (c) Make the smile the focal point.",
          {
            parts: [
              { label: "a", prompt: "Name two elements.", marks: 2 },
              { label: "b", prompt: "Explain their effect.", marks: 2 },
              { label: "c", prompt: "Suggest one improvement.", marks: 2 },
            ],
            commonErrors: [
              "Choosing scary elements for a friendly dragon.",
              "Listing elements without purpose.",
            ],
          },
        ),
        mcqQ(
          "pypa-u1-l11-c1-q16",
          "challenge",
          "Which combination of elements would best suggest a spooky forest?",
          [
            ["a", "Bright yellows, smooth curves, soft texture"],
            ["b", "Dark greens and browns, jagged lines, rough texture"],
            ["c", "Pastel pinks, circles, smooth lines"],
            ["d", "White space, tiny shapes, flat colour"],
          ],
          "b",
          [
            [
              "principle",
              "Elements and mood",
              "Dark colours, jagged lines and rough texture can create a spooky feeling.",
            ],
          ],
          [
            [
              "Dark colours and jagged lines suggest mystery and danger, fitting a spooky forest.",
              1,
              "B",
            ],
          ],
          "**(b)** Dark greens and browns, jagged lines, rough texture",
          ["Ignoring how elements combine to create mood."],
        ),
      ],
    },
    {
      id: "pypa-u1-visual-techniques",
      title: "Materials and techniques",
      skill:
        "Choose appropriate materials and techniques for visual art purposes such as drawing, painting, collage and sculpture.",
      lesson: {
        sections: [
          {
            heading: "Materials have character",
            body: "Pencil gives precise lines; crayons give bold colour; paint blends smoothly; clay can be shaped and dried. Each material has strengths and limits. Choosing the right tool helps express the idea.",
          },
          {
            heading: "Techniques create effects",
            body: "**Techniques** include hatching, stippling, blending, layering and tearing paper. Practising techniques helps artists control texture, tone and pattern. Experimenting safely helps students discover what works.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypa-u1-l11-c2-q1",
          "foundation",
          "Which material is best for blending smooth colours?",
          [
            ["a", "Charcoal stick"],
            ["b", "Paint"],
            ["c", "Corrugated paper"],
            ["d", "String"],
          ],
          "b",
          [
            [
              "technique",
              "Material choice",
              "Paint can be blended to create smooth colour transitions.",
            ],
          ],
          [
            [
              "Paint blends smoothly; charcoal is soft but less controlled, paper and string are for other techniques.",
              1,
              "B",
            ],
          ],
          "**(b)** Paint",
          ["Choosing a material without matching the technique."],
        ),
        openQ(
          "pypa-u1-l11-c2-q2",
          "core",
          2,
          "Name two techniques for creating texture in a drawing.",
          [
            [
              "technique",
              "Textural techniques",
              "Hatching, stippling and cross-hatching can create texture.",
            ],
          ],
          [
            ["Name one technique such as hatching or stippling.", 1, "M"],
            [
              "Name a second technique such as cross-hatching or smudging.",
              1,
              "A",
            ],
          ],
          "Examples: hatching, stippling, cross-hatching, smudging, scribbling.",
          {
            commonErrors: [
              "Naming materials instead of techniques.",
              "Giving only one technique.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l11-c2-q3",
          "challenge",
          3,
          "Explain why artists experiment with materials before finishing a work.",
          [
            [
              "principle",
              "Exploration",
              "Experimentation reveals material behaviour and creative possibilities.",
            ],
            [
              "context",
              "Example",
              "Testing paint thickness or paper tearing prevents mistakes in the final piece.",
            ],
          ],
          [
            ["Materials behave differently from expectations.", 1, "M"],
            [
              "Experimenting helps artists choose techniques confidently.",
              1,
              "M",
            ],
            [
              "Conclude that exploration improves control and intention.",
              1,
              "A",
            ],
          ],
          "Experimenting helps artists understand materials and choose techniques that support their idea.",
          {
            commonErrors: [
              "Saying experimentation is wasteful.",
              "Ignoring material limitations.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l11-c2-q4",
          "challenge",
          6,
          "Create a mixed-media landscape using at least two materials.",
          [
            [
              "skill",
              "Mixed media",
              "Combining materials can create varied textures and meanings.",
            ],
            [
              "context",
              "Landscape",
              "The artwork should communicate a place, mood or story.",
            ],
          ],
          [
            ["a", "Name the two materials you would use.", 1, "M"],
            [
              "a",
              "Examples: paint and collage, pencil and fabric, clay and paper.",
              1,
              "A",
            ],
            [
              "b",
              "Explain how each material contributes to the landscape.",
              1,
              "M",
            ],
            [
              "b",
              "Paint may create sky; collage may create trees or texture.",
              1,
              "R",
            ],
            ["c", "Suggest one challenge and how to solve it.", 1, "M"],
            [
              "c",
              "Example: materials not sticking; solve with glue or layering.",
              1,
              "A",
            ],
          ],
          "(a) Paint and collage. (b) Paint for sky, collage for texture. (c) Glue or layer to attach materials.",
          {
            parts: [
              { label: "a", prompt: "Name two materials.", marks: 2 },
              { label: "b", prompt: "Explain their roles.", marks: 2 },
              {
                label: "c",
                prompt: "Suggest one challenge and solution.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Choosing materials randomly.",
              "Ignoring adhesion or technique limits.",
            ],
          },
        ),
        mcqQ(
          "pypa-u1-l11-c2-q5",
          "foundation",
          "Which tool is best for cutting paper shapes?",
          [
            ["a", "A paintbrush"],
            ["b", "Scissors"],
            ["c", "A glue stick"],
            ["d", "A pencil"],
          ],
          "b",
          [
            [
              "technique",
              "Cutting tools",
              "Scissors are the standard tool for cutting paper shapes safely.",
            ],
          ],
          [
            [
              "Scissors cut paper; brushes paint, glue sticks stick, pencils draw.",
              1,
              "B",
            ],
          ],
          "**(b)** Scissors",
          ["Choosing tools without matching their purpose."],
        ),
        mcqQ(
          "pypa-u1-l11-c2-q6",
          "foundation",
          "Which technique uses many small dots to create tone or texture?",
          [
            ["a", "Stippling"],
            ["b", "Blending"],
            ["c", "Layering"],
            ["d", "Tearing"],
          ],
          "a",
          [
            [
              "technique",
              "Stippling",
              "Stippling builds tone or texture from small dots.",
            ],
          ],
          [
            [
              "Stippling uses dots; blending smooths, layering stacks, tearing creates collage edges.",
              1,
              "B",
            ],
          ],
          "**(a)** Stippling",
          ["Confusing stippling with other techniques."],
        ),
        mcqQ(
          "pypa-u1-l11-c2-q7",
          "core",
          "Why might an artist choose clay instead of paint for a sculpture?",
          [
            ["a", "Clay is always cheaper"],
            ["b", "Clay can be shaped into three dimensions"],
            ["c", "Paint cannot be coloured"],
            ["d", "Clay does not need to dry"],
          ],
          "b",
          [
            [
              "principle",
              "Material choice",
              "Sculpture needs a material that can hold a three-dimensional shape; clay can be moulded.",
            ],
          ],
          [
            [
              "Clay can be shaped in 3D; paint is mainly for flat surfaces.",
              1,
              "B",
            ],
          ],
          "**(b)** Clay can be shaped into three dimensions",
          ["Choosing materials without matching the artwork type."],
        ),
        mcqQ(
          "pypa-u1-l11-c2-q8",
          "core",
          "Which technique creates smooth colour transitions in a painting?",
          [
            ["a", "Stippling"],
            ["b", "Blending"],
            ["c", "Cross-hatching"],
            ["d", "Collage"],
          ],
          "b",
          [
            [
              "technique",
              "Blending",
              "Blending mixes wet colours to create smooth transitions.",
            ],
          ],
          [
            [
              "Blending smooths colour; stippling and hatching create texture with marks.",
              1,
              "B",
            ],
          ],
          "**(b)** Blending",
          ["Confusing texture techniques with blending."],
        ),
        mcqQ(
          "pypa-u1-l11-c2-q9",
          "challenge",
          "An artist wants to show rough tree bark realistically. Which choice fits best?",
          [
            ["a", "Smooth blending only"],
            ["b", "Torn paper edges or cross-hatching"],
            ["c", "Flat single colour"],
            ["d", "No texture at all"],
          ],
          "b",
          [
            [
              "principle",
              "Matching technique to subject",
              "Rough textures need techniques that create uneven, tactile marks.",
            ],
          ],
          [
            [
              "Torn edges and cross-hatching create rough texture suitable for bark.",
              1,
              "B",
            ],
          ],
          "**(b)** Torn paper edges or cross-hatching",
          ["Ignoring texture when choosing a technique."],
        ),
        {
          id: "pypa-u1-l11-c2-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A collage uses 5 pieces of blue paper and 3 pieces of green paper. (a) How many pieces are blue? (b) How many pieces of paper are there in total?",
          response: {
            type: "numeric",
            parts: [
              { label: "Blue pieces", answer: 5 },
              { label: "Total pieces", answer: 8 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Counting materials",
                statement:
                  "Counting materials means tallying each type, then combining groups for the total.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read the number of blue pieces from the description.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Add both groups: 5 + 3 = 8.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 5 (b) 8",
            commonErrors: [
              "Adding before reading the question.",
              "Miscounting the groups.",
            ],
          },
        },
        openQ(
          "pypa-u1-l11-c2-q11",
          "core",
          2,
          "Name two safety rules to follow when using scissors or sharp tools in art class.",
          [
            [
              "technique",
              "Safe tool use",
              "Sharp tools must be handled carefully to avoid injury.",
            ],
          ],
          [
            ["Name one rule such as cutting away from your body.", 1, "M"],
            [
              "Name a second rule such as passing scissors handle-first or keeping them closed.",
              1,
              "A",
            ],
          ],
          "Examples: cut away from your body, pass scissors handle-first, keep blades closed, put tools away after use.",
          {
            commonErrors: [
              "Only naming one rule.",
              "Giving rules unrelated to sharp tools.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l11-c2-q12",
          "core",
          2,
          "Describe the difference between hatching and cross-hatching.",
          [
            [
              "technique",
              "Hatching and cross-hatching",
              "Hatching uses parallel lines; cross-hatching crosses lines to build darker tones.",
            ],
          ],
          [
            ["Hatching uses parallel lines in one direction.", 1, "M"],
            [
              "Cross-hatching crosses lines in different directions for darker tone.",
              1,
              "A",
            ],
          ],
          "Hatching is one set of parallel lines; cross-hatching adds crossing lines for darker shading.",
          {
            commonErrors: [
              "Treating them as the same technique.",
              "Not mentioning tone or direction.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l11-c2-q13",
          "challenge",
          3,
          "Explain why an artist might layer materials in a mixed-media artwork.",
          [
            [
              "principle",
              "Layering",
              "Layers add depth, texture and meaning by combining materials.",
            ],
            [
              "technique",
              "Mixed media",
              "Different materials can be stacked to create new effects.",
            ],
          ],
          [
            ["Layers can add depth and visual interest.", 1, "M"],
            [
              "Different materials can create varied textures or meanings.",
              1,
              "M",
            ],
            ["Conclude that layering expands creative possibilities.", 1, "A"],
          ],
          "Layering adds depth, texture and meaning by combining materials that each contribute something.",
          {
            commonErrors: [
              "Saying layering is only decorative.",
              "Ignoring material interactions.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l11-c2-q14",
          "challenge",
          3,
          "Compare drawing a sky with pencil and painting a sky with watercolour. Which is better for blending, and why?",
          [
            [
              "comparison",
              "Pencil vs paint",
              "Paint blends smoothly; pencil is better for fine detail and control.",
            ],
          ],
          [
            ["Paint can be blended for smooth colour transitions.", 1, "M"],
            ["Pencil gives precise lines but limited colour blending.", 1, "M"],
            [
              "Conclude paint suits soft skies; pencil suits detailed work.",
              1,
              "A",
            ],
          ],
          "Watercolour blends smoothly for skies; pencil offers control but less colour blending.",
          {
            commonErrors: [
              "Claiming one is always better.",
              "Not linking choice to purpose.",
            ],
          },
        ),
        openQ(
          "pypa-u1-l11-c2-q15",
          "challenge",
          6,
          "Design a textured bookmark using at least two techniques.",
          [
            [
              "skill",
              "Technique combination",
              "Combining techniques can create richer texture and meaning.",
            ],
            [
              "context",
              "Bookmark",
              "The design should be small, durable and appealing to touch or sight.",
            ],
          ],
          [
            ["a", "Name the two techniques you would use.", 1, "M"],
            [
              "a",
              "Examples: stippling and torn edges, hatching and collage.",
              1,
              "A",
            ],
            ["b", "Explain how each technique creates texture.", 1, "M"],
            [
              "b",
              "Dots create bumpy tone; torn edges create rough silhouette.",
              1,
              "R",
            ],
            [
              "c",
              "Suggest one way to make the bookmark more durable or appealing.",
              1,
              "M",
            ],
            ["c", "Example: laminate it or add a ribbon tassel.", 1, "A"],
          ],
          "(a) Stippling and torn edges. (b) Dots make tone; torn edges make rough outline. (c) Laminate or add tassel.",
          {
            parts: [
              { label: "a", prompt: "Name two techniques.", marks: 2 },
              { label: "b", prompt: "Explain texture effect.", marks: 2 },
              { label: "c", prompt: "Suggest one improvement.", marks: 2 },
            ],
            commonErrors: [
              "Choosing incompatible techniques.",
              "Ignoring the bookmark's purpose.",
            ],
          },
        ),
        mcqQ(
          "pypa-u1-l11-c2-q16",
          "challenge",
          "Why is it useful to test a technique on scrap paper before the final artwork?",
          [
            ["a", "Scrap paper is more colourful"],
            ["b", "To practise and avoid mistakes on the final piece"],
            ["c", "Final paper cannot be painted"],
            ["d", "To use up old materials"],
          ],
          "b",
          [
            [
              "principle",
              "Experimentation",
              "Testing on scrap paper builds skill and prevents errors in finished work.",
            ],
          ],
          [
            [
              "Practising on scrap reduces risk of ruining the final artwork.",
              1,
              "B",
            ],
          ],
          "**(b)** To practise and avoid mistakes on the final piece",
          ["Thinking experimentation wastes materials."],
        ),
      ],
    },
  ],
};
