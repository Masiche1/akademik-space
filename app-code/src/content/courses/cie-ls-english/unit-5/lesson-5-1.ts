import type { Lesson } from "../../../types.ts";

export const lesson51: Lesson = {
  id: "cile-u5-lesson-5-1",
  code: "5-1",
  title: "Expository writing: explaining processes",
  goal: "I CAN write clear explanations of processes and concepts using logical sequence, technical vocabulary and examples.",
  standards: ["0861 Writing: expository skills"],
  vocabulary: [
    {
      term: "Exposition",
      definition:
        "Writing that explains or informs — processes, concepts, instructions.",
    },
    {
      term: "Chronological order",
      definition: "Steps arranged in the order they occur.",
    },
    {
      term: "Technical vocabulary",
      definition:
        "Subject-specific terms used precisely (e.g. 'photosynthesis', 'mitosis').",
    },
    {
      term: "Connective",
      definition:
        "Words that link ideas — 'first', 'then', 'because', 'however'.",
    },
    {
      term: "Analogy",
      definition:
        "Comparing a complex idea to something familiar to aid understanding.",
    },
    {
      term: "Definition",
      definition: "A precise statement of what a term means in context.",
    },
  ],
  concepts: [
    {
      id: "cile-u5-process-explanation",
      title: "Explaining processes",
      skill:
        "Write clear, logical explanations of how things work using sequence, connectives and precise vocabulary.",
      lesson: {
        sections: [
          {
            heading: "Structure of process explanation",
            body: "- **Introduce**: what the process is and why it matters.\n- **Sequence**: steps in logical order — usually chronological.\n- **Detail**: what happens at each stage and why.\n- **Conclude**: the outcome or significance.",
          },
          {
            heading: "Language of explanation",
            body: "- **Connectives**: 'first', 'then', 'next', 'finally' for sequence; 'because', 'so', 'therefore' for cause.\n- **Technical terms**: use them precisely — define if the audience may not know them.\n- **Active voice**: 'The machine compresses the air' is clearer than 'The air is compressed by the machine' for processes.",
          },
          {
            heading: "Clarity checks",
            body: "- Can a reader follow without prior knowledge?\n- Are steps in the right order?\n- Are technical terms defined or familiar?\n- Is the explanation accurate — no skipped stages?",
          },
        ],
        keyFormulas: [
          {
            name: "Process explanation",
            statement:
              "Introduce → sequence → detail → conclude. Use connectives for logic and technical terms precisely.",
          },
        ],
        workedExample: {
          problem: "Explain how to make a cup of tea in three steps.",
          solution:
            "1. Boil water and warm the cup. 2. Add a tea bag and pour the water. 3. Steep for three minutes, then remove the bag. Each step is sequential, uses connectives, and is precise.",
        },
      },
      questions: [
        {
          id: "cile-u5-process-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which connective best introduces the final step in a process explanation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Finally" },
              { id: "b", text: "However" },
              { id: "c", text: "Although" },
              { id: "d", text: "Similarly" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Sequence connectives",
                statement: "'Finally' signals the last step.",
              },
            ],
            steps: [
              {
                reasoning: "'Finally' marks the end of a sequence.",
                working: "\\text{'finally'}",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Finally",
            commonErrors: [
              "Choosing 'however' — that signals contrast, not sequence.",
            ],
          },
        },
        {
          id: "cile-u5-process-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is chronological order important in process explanations?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Chronological order",
                statement:
                  "Steps must occur in the order they actually happen for the process to work.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Processes are causal — each step depends on the previous.",
                working: "\\text{causal}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Wrong order makes the explanation inaccurate and unusable.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Each step depends on the previous one; chronological order ensures the explanation is accurate and the reader can follow the process correctly.",
            commonErrors: [
              "Saying 'it sounds better' — the reason is logical necessity, not style.",
            ],
          },
        },
        {
          id: "cile-u5-process-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student writes: 'Photosynthesis is when plants make food.' Improve this definition for clarity and precision.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Precise definition",
                statement:
                  "Definitions should state what the thing IS, using accurate technical terms.",
              },
            ],
            steps: [
              {
                reasoning: "Problem: 'make food' is vague — what food? how?",
                working: "\\text{vague}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix: specify the process — 'the process by which green plants convert light energy into chemical energy (glucose) using chlorophyll'.",
                working: "\\text{precise}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Add context: where it happens (chloroplasts), what it needs (light, water, CO2).",
                working: "\\text{context}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Result: accurate, complete, technically correct.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'Photosynthesis is the process by which green plants use light energy, water and carbon dioxide to produce glucose and oxygen, occurring in chloroplasts.' — precise, technical, complete.",
            commonErrors: [
              "Adding more vague words ('natural process') instead of technical precision.",
            ],
          },
        },
        {
          id: "cile-u5-process-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are writing an explanation of how a specific process works (e.g. photosynthesis, water cycle, making bread).",
          parts: [
            {
              label: "a",
              prompt: "Write an introduction defining the process.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "List the steps in logical order.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain one step in detail using technical vocabulary.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Write a conclusion explaining the outcome or significance.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Expository structure",
                statement:
                  "Introduce → sequence → detail → conclude, with precise technical language.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Introduction defines the process accurately.",
                working: "\\text{definition}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Clear and accessible.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Steps in correct chronological order.",
                working: "\\text{order}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "All essential steps included.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "One step explained with technical terms.",
                working: "\\text{technical}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Explanation is accurate and clear.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Conclusion states the outcome/significance.",
                working: "\\text{outcome}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Connects back to introduction.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Concise and meaningful.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) accurate introduction (b) logical step sequence (c) detailed technical explanation (d) meaningful conclusion",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Clear definition.",
                part: "a",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "a" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct sequence.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Disordered.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Technical detail accurate.",
                part: "c",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "c" },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Meaningful, connected conclusion.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial.",
                part: "d",
              },
            ],
            commonErrors: [
              "In (c) using technical terms without explaining them.",
            ],
          },
        },
        {
          id: "cile-u5-process-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which connective best signals a cause-and-effect link in a process explanation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Despite" },
              { id: "b", text: "Meanwhile" },
              { id: "c", text: "Therefore" },
              { id: "d", text: "However" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Cause-effect connectives",
                statement:
                  "'Therefore' and 'as a result' signal that one event causes the next.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Therefore' marks a result — cause-effect, not contrast or time.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Therefore",
            commonErrors: ["Choosing 'however' — that signals contrast."],
          },
        },
        {
          id: "cile-u5-process-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is active voice usually clearer than passive voice when explaining a process?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Active voice",
                statement:
                  "Active voice names the agent doing the action, making processes easier to follow.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'The machine compresses the air' tells the reader who acts and what happens.",
                working: "\\text{agent + action}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "'The air is compressed by the machine' buries the agent and weakens the sequence.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Active voice names the agent and action directly ('The machine compresses the air'), while passive voice ('The air is compressed by the machine') hides the agent and makes the process harder to follow.",
            commonErrors: [
              "Saying active voice is 'shorter' — the advantage is clarity of agency, not length.",
            ],
          },
        },
        {
          id: "cile-u5-process-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Read this process sentence: 'First boil the water, then add the pasta, next drain it, and finally serve it.'",
          response: {
            type: "numeric",
            parts: [
              { label: "Steps described", answer: 4 },
              { label: "Sequence connectives", answer: 4 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Sequence analysis",
                statement:
                  "Count each action as a step and each ordering word as a connective.",
              },
            ],
            steps: [
              {
                reasoning: "Actions: boil, add pasta, drain, serve — 4 steps.",
                working: "4",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning: "Connectives: first, then, next, finally — 4.",
                working: "4",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "4 steps and 4 sequence connectives",
            commonErrors: [
              "Counting 'it' or 'the water' as steps — only actions count.",
            ],
          },
        },
        {
          id: "cile-u5-process-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which sentence best defines a technical term for a general audience?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Photosynthesis is a thing plants do." },
              {
                id: "b",
                text: "Photosynthesis is the process by which green plants convert light energy into glucose and oxygen.",
              },
              {
                id: "c",
                text: "Photosynthesis is complicated and scientific.",
              },
              {
                id: "d",
                text: "Photosynthesis: chlorophyll, stomata, Calvin cycle.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Accessible definition",
                statement:
                  "A good definition states what the term IS in accurate, plain language.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(b) is precise and complete without unexplained jargon.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(b)** Photosynthesis is the process by which green plants convert light energy into glucose and oxygen.",
            commonErrors: [
              "Choosing (c) — a list of terms is not a definition.",
            ],
          },
        },
        {
          id: "cile-u5-process-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student writes: 'The water cycle is when water goes up and comes down.' Improve this definition for clarity and precision.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Precise definition",
                statement:
                  "Definitions should state the process accurately with its key stages.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Problem: 'goes up and comes down' is vague — which stages?",
                working: "\\text{vague}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Name the stages: evaporation, condensation, precipitation, collection.",
                working: "\\text{stages}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Use technical terms precisely and mention the driving force (the sun).",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Result: accurate, complete, technically correct.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'The water cycle is the continuous movement of water between the earth's surface and atmosphere: the sun evaporates surface water, it condenses into clouds, falls as precipitation, and collects in oceans, rivers and groundwater.'",
            commonErrors: [
              "Replacing vague words with equally vague ones ('natural process') instead of naming stages.",
            ],
          },
        },
        {
          id: "cile-u5-process-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "A student writes a five-sentence paragraph about making tea but uses no connectives. How many sequence connectives should ideally be added to show the order?",
          response: {
            type: "numeric",
            parts: [{ label: "Connectives needed", answer: 3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Sequence signalling",
                statement:
                  "Each transition between steps needs a connective such as 'then', 'next' or 'finally'.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Five sentences describing ordered steps have four boundaries; three connectives between the middle steps plus one opener or closer typically suffice — minimum 3 clear sequence links.",
                working: "3",
                marks: 2,
                markCode: "AO2",
              },
            ],
            finalAnswer: "3",
            commonErrors: [
              "Answering 4 or 5 — connectives mark transitions, not every sentence.",
            ],
          },
        },
        {
          id: "cile-u5-process-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which order best structures a process explanation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Detail → introduction → conclusion" },
              {
                id: "b",
                text: "Introduction → sequence → detail → conclusion",
              },
              { id: "c", text: "Conclusion → steps → introduction" },
              { id: "d", text: "Random order with examples" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Process structure",
                statement: "Introduce → sequence → detail → conclude.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The reader needs the context first, then ordered steps, then the outcome.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(b)** Introduction → sequence → detail → conclusion",
            commonErrors: [
              "Choosing (a) — conclusions cannot precede the steps they summarise.",
            ],
          },
        },
        {
          id: "cile-u5-process-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why technical terms should be defined or contextualised for the intended audience.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Audience-aware vocabulary",
                statement:
                  "Technical terms are precise but exclude readers who do not know them.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Undefined jargon blocks understanding — the reader cannot follow the explanation.",
                working: "\\text{access}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Definitions keep precision while making the text accessible.",
                working: "\\text{precision+access}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "The audience decides: experts may need no definition; general readers do.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Technical terms are precise but opaque to unfamiliar readers; defining or contextualising them preserves accuracy while ensuring the intended audience can follow the explanation.",
            commonErrors: [
              "Saying definitions are 'unnecessary' — accuracy without access is a failure of explanation.",
            ],
          },
        },
        {
          id: "cile-u5-process-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A student explains water purification in 3 stages, but the actual process has 5 essential stages. How many essential stages are missing from the explanation?",
          response: {
            type: "numeric",
            parts: [{ label: "Missing stages", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Completeness",
                statement:
                  "A process explanation must include every essential stage — skipped stages make it inaccurate.",
              },
            ],
            steps: [
              {
                reasoning: "5 - 3 = 2 stages are missing.",
                working: "5-3=2",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "2",
            commonErrors: [
              "Answering 5 — the question asks how many are missing, not the total.",
            ],
          },
        },
        {
          id: "cile-u5-process-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is the most precise technical term for the gas plants absorb during photosynthesis?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Carbon dioxide" },
              { id: "b", text: "Air" },
              { id: "c", text: "Sunlight" },
              { id: "d", text: "Oxygen" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Technical vocabulary",
                statement:
                  "Technical terms name things exactly — 'carbon dioxide' not 'air'.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Plants absorb carbon dioxide specifically; 'air' is a mixture and 'oxygen' is released, not absorbed.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Carbon dioxide",
            commonErrors: [
              "Choosing 'air' — it contains many gases; precision requires the specific gas.",
            ],
          },
        },
        {
          id: "cile-u5-process-q15",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "A student's process explanation jumps between stages: 'The dough rises. It is baked. The bread is sliced.' Rewrite these three sentences as one cohesive, sequential explanation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cohesion in processes",
                statement:
                  "Sequence connectives and pronouns link steps into a readable process.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Add sequence connectives: 'first/then/finally' or 'after rising'.",
                working: "\\text{connectives}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Keep the correct chronological order: rise → bake → slice.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Use pronouns or repetition to link referents ('it', 'the dough').",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Add minimal necessary detail (e.g. oven temperature, time) for clarity.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Result reads as one smooth process, not three fragments.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "e.g. 'First the dough rises for an hour; then it is baked in a hot oven until golden. Finally, the bread is sliced and served.' — ordered, connected, complete.",
            commonErrors: [
              "Adding connectives but leaving the order wrong — cohesion cannot fix logic.",
            ],
          },
        },
        {
          id: "cile-u5-process-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are writing an explanation of how a specific process works (e.g. recycling, the water cycle, how a bicycle brake works).",
          parts: [
            {
              label: "a",
              prompt:
                "Choose the process and write an introduction defining it and stating why it matters.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "List the stages in correct chronological order.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain one stage in detail using at least two technical terms.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Write a conclusion stating the outcome and evaluate whether a reader with no prior knowledge could follow your explanation.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Process explanation",
                statement:
                  "Introduce → sequence → detail → conclude, with precise vocabulary and explicit logic.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Process defined accurately and its significance stated.",
                working: "\\text{definition+purpose}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Introduction is clear and accessible.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Stages in correct chronological order.",
                working: "\\text{order}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "All essential stages included — none skipped.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "One stage explained with two or more technical terms.",
                working: "\\text{technical detail}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Terms used precisely and accurately.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Conclusion states the outcome of the process.",
                working: "\\text{outcome}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning:
                  "Evaluation of accessibility is honest and specific.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Evaluation leads to a clear judgement.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) defined process + purpose (b) complete ordered stages (c) detailed technical stage (d) outcome + accessibility judgement",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Accurate definition and purpose.",
                part: "a",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or missing.",
                part: "a",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct complete sequence.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Disordered or incomplete.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Technical detail accurate.",
                part: "c",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "c" },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Outcome plus honest accessibility evaluation.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial evaluation.",
                part: "d",
              },
            ],
            commonErrors: [
              "In (d) asserting accessibility without checking whether terms were defined.",
            ],
          },
        },
      ],
    },
    {
      id: "cile-u5-information-texts",
      title: "Information and report writing",
      skill:
        "Write clear information texts and reports using appropriate structure, tone and organisation.",
      lesson: {
        sections: [
          {
            heading: "Information text features",
            body: "- **Headings and subheadings**: organise content, guide the reader.\n- **Paragraphs**: one idea each, topic sentence first.\n- **Bullet points**: for lists of facts, features, steps.\n- **Technical terms**: used precisely for the intended audience.",
          },
          {
            heading: "Report structure",
            body: "- **Title**: states the subject clearly.\n- **Introduction**: purpose and context.\n- **Findings/body**: organised sections — chronological, by category, or by importance.\n- **Conclusion**: summary of key points or recommendations.",
          },
          {
            heading: "Tone for information",
            body: "- **Formal but accessible**: precise, objective, no slang or contractions.\n- **Audience-aware**: experts get technical terms; general readers get explanations.\n- **Objective**: present facts without personal opinion unless reporting it.",
          },
        ],
        keyFormulas: [
          {
            name: "Information text",
            statement:
              "Clear headings + one idea per paragraph + precise vocabulary + objective tone = effective information text.",
          },
        ],
        workedExample: {
          problem: "Write a report title for a school recycling survey.",
          solution:
            "'Recycling Habits in Year 9: Survey Report' — clear, specific, states subject and method.",
        },
      },
      questions: [
        {
          id: "cile-u5-info-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is the most appropriate title for a report about a school trip?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "School Trip to the Science Museum: Report" },
              { id: "b", text: "A Day Out" },
              { id: "c", text: "Things We Saw" },
              { id: "d", text: "Our Amazing Trip!" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Report title",
                statement:
                  "Titles state subject and purpose clearly and formally.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(b) is specific, formal, and states subject + type.",
                working: "\\text{specific/ formal}",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** School Trip to the Science Museum: Report",
            commonErrors: [
              "Choosing (a) — too informal and vague for a report.",
            ],
          },
        },
        {
          id: "cile-u5-info-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why bullet points are useful in information texts.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Bullet points",
                statement: "They present lists of facts clearly and scannably.",
              },
            ],
            steps: [
              {
                reasoning: "Bullets break information into digestible units.",
                working: "\\text{digestible}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "They allow skimming — readers can find key facts quickly.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Bullet points break information into clear, scannable units — readers can quickly identify key facts without reading every sentence.",
            commonErrors: [
              "Saying 'they look nice' — the function is clarity and scannability.",
            ],
          },
        },
        {
          id: "cile-u5-info-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student writes a report with no headings, long paragraphs, and informal language ('stuff', 'loads of'). Rewrite the approach to make it more effective.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Report conventions",
                statement:
                  "Headings, short paragraphs, formal vocabulary are required.",
              },
            ],
            steps: [
              {
                reasoning: "Problem: no headings — reader cannot navigate.",
                working: "\\text{no headings}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix: add headings and subheadings for each section.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Problem: long paragraphs — overwhelming.",
                working: "\\text{long paragraphs}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix: break into one-idea paragraphs, use bullets for lists, replace informal words with precise terms.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Add clear headings/subheadings, break paragraphs into single ideas, use bullets for lists, and replace informal words ('stuff', 'loads of') with precise formal vocabulary.",
            commonErrors: [
              "Only fixing one issue — reports need structure AND register AND paragraph control.",
            ],
          },
        },
        {
          id: "cile-u5-info-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are writing an information text about a topic of your choice (e.g. a scientific process, a historical event, a technical how-to).",
          parts: [
            {
              label: "a",
              prompt:
                "Write a title and introduction stating the subject and purpose.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Plan the sections with headings.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Write one paragraph demonstrating clear structure and precise vocabulary.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Explain how your text is organised for the reader.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Information text",
                statement:
                  "Title + intro + headed sections + precise vocabulary + objective tone.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Title states subject; introduction states purpose.",
                working: "\\text{title+purpose}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Clear and appropriate.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Headings organise content logically.",
                working: "\\text{headings}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Sections cover all essential points.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "Paragraph has topic sentence, supporting detail, precise vocabulary.",
                working: "\\text{structure+vocab}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Clear and accurate.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "Organisation explained — headings, paragraphing, sequence.",
                working: "\\text{organisation}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Reader navigation addressed.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Conclusion is clear.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) title + purpose (b) logical headings (c) structured paragraph with precise vocab (d) organisation explained",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Clear title and intro.",
                part: "a",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "a" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Logical headings.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Missing.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Well-structured paragraph.",
                part: "c",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "c" },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Organisation clearly explained.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial.",
                part: "d",
              },
            ],
            commonErrors: [
              "In (d) listing features without explaining how they help the reader.",
            ],
          },
        },
        {
          id: "cile-u5-info-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the best way to organise a long information text so readers can navigate it?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Headings and subheadings" },
              { id: "b", text: "Random order of facts" },
              { id: "c", text: "No structure at all" },
              { id: "d", text: "One very long paragraph" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Headings",
                statement:
                  "Headings and subheadings organise content and guide the reader.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Headings divide the text into clear sections the reader can scan.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Headings and subheadings",
            commonErrors: [
              "Choosing (a) — a single paragraph gives the reader no navigation.",
            ],
          },
        },
        {
          id: "cile-u5-info-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why information texts should contain one idea per paragraph.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Paragraph unity",
                statement:
                  "One paragraph = one idea; mixed ideas confuse the reader.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A single idea per paragraph keeps the topic sentence clear and support focused.",
                working: "\\text{unity}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Readers can locate and recall information faster when each paragraph has one function.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "One idea per paragraph keeps each paragraph unified, makes the topic sentence meaningful, and lets readers find and remember information quickly.",
            commonErrors: [
              "Saying it 'looks tidier' — the reason is cognitive clarity, not appearance.",
            ],
          },
        },
        {
          id: "cile-u5-info-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A report outline reads: '1. Introduction 2. Method 3. Findings 4. Cost analysis 5. Conclusion'.",
          response: {
            type: "numeric",
            parts: [
              { label: "Main sections", answer: 5 },
              { label: "Findings subsections", answer: 0 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Report structure",
                statement: "Count each numbered heading as one section.",
              },
            ],
            steps: [
              {
                reasoning: "Five numbered headings = 5 sections.",
                working: "5",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning:
                  "No subheadings are indicated under Findings, so 0 subsections.",
                working: "0",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "5 main sections, 0 subsections",
            commonErrors: [
              "Counting 'Findings' and 'Cost analysis' as one section — each numbered item counts separately.",
            ],
          },
        },
        {
          id: "cile-u5-info-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which tone is most appropriate for a school trip report?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Formal, precise and objective" },
              { id: "b", text: "Chatty and jokey" },
              { id: "c", text: "Emotional and dramatic" },
              { id: "d", text: "Slang-heavy and casual" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Information tone",
                statement:
                  "Information texts use formal, precise, objective language.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Reports inform; objectivity and precision serve that purpose.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Formal, precise and objective",
            commonErrors: [
              "Choosing (a) — informality undermines report credibility.",
            ],
          },
        },
        {
          id: "cile-u5-info-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain the difference between an information text and a report.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Text vs report",
                statement:
                  "Both inform objectively; a report adds a defined structure with findings and conclusion.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Information text: any text that explains or informs using headings, paragraphs and facts.",
                working: "\\text{inform}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Report: a formal information text with title, introduction, organised findings and conclusion/recommendations.",
                working: "\\text{structured}",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "An information text explains a subject objectively; a report is a formal kind of information text with a title, introduction, organised findings sections and a conclusion or recommendations.",
            commonErrors: [
              "Saying a report is 'longer' — the difference is structure and purpose, not length.",
            ],
          },
        },
        {
          id: "cile-u5-info-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Count the paragraphs in this extract: 'The museum opened in 1998.\\n\\nIt houses over 5,000 artefacts.\\n\\nThe main gallery focuses on ancient Egypt.\\n\\nA new wing opened last year.'",
          response: {
            type: "numeric",
            parts: [{ label: "Paragraphs", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Paragraph",
                statement:
                  "A paragraph is a block of text separated by a blank line.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Four blocks separated by blank lines = 4 paragraphs.",
                working: "4",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "4",
            commonErrors: [
              "Counting sentences (also 4 here) rather than paragraph blocks — check blank-line separation.",
            ],
          },
        },
        {
          id: "cile-u5-info-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which sentence belongs in the conclusion of a report?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The bus left at 9 am." },
              { id: "b", text: "Tickets cost £5 each." },
              {
                id: "c",
                text: "The survey found that 70% of students support longer lunch breaks, suggesting the school should trial them.",
              },
              { id: "d", text: "First we visited the dinosaur gallery." },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Report conclusion",
                statement:
                  "Conclusions summarise key findings and may offer recommendations.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(b) summarises a finding and draws a recommendation — the function of a conclusion.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(c)** The survey found that 70% of students support longer lunch breaks, suggesting the school should trial them.",
            commonErrors: [
              "Choosing a body detail like (c) — conclusions synthesise, not add new facts.",
            ],
          },
        },
        {
          id: "cile-u5-info-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain what 'audience-aware' vocabulary means in information writing.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Audience awareness",
                statement:
                  "Vocabulary should match what the intended reader knows.",
              },
            ],
            steps: [
              {
                reasoning:
                  "For expert readers, precise technical terms can be used without explanation.",
                working: "\\text{experts}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "For general readers, technical terms need definition or plain-language equivalents.",
                working: "\\text{general}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Effect: the reader understands without being talked down to or confused.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Audience-aware vocabulary matches the reader's knowledge: experts get precise technical terms, while general readers get definitions or plain equivalents — clarity without condescension.",
            commonErrors: [
              "Saying 'use simple words for everyone' — experts need precision too; adapt, don't dumb down.",
            ],
          },
        },
        {
          id: "cile-u5-info-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A report has 4 main sections. Three of them each contain 2 subheadings. How many headings appear in the report in total?",
          response: {
            type: "numeric",
            parts: [{ label: "Total headings", answer: 10 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Headings",
                statement: "Total headings = main sections + all subheadings.",
              },
            ],
            steps: [
              {
                reasoning: "4 + (3 × 2) = 4 + 6 = 10 headings.",
                working: "4+6=10",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "10",
            commonErrors: [
              "Answering 7 — forgetting that each of the three sections has TWO subheadings.",
            ],
          },
        },
        {
          id: "cile-u5-info-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which phrase is too informal for a school report?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The results indicate" },
              { id: "b", text: "There were loads of problems" },
              { id: "c", text: "The findings suggest" },
              { id: "d", text: "Approximately 60% agreed" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Formal register",
                statement:
                  "Reports avoid slang and vague informal quantifiers like 'loads of'.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Loads of' is vague and informal; the others are precise formal phrasing.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** There were loads of problems",
            commonErrors: [
              "Choosing (a) or (d) — 'indicate' and 'suggest' are standard report verbs.",
            ],
          },
        },
        {
          id: "cile-u5-info-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Improve this report paragraph: 'We did a survey and stuff. Loads of people liked the new canteen. It was good.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Report revision",
                statement:
                  "Replace informal words with precise terms, add a topic sentence and support.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Replace 'stuff' with the actual method — e.g. 'a questionnaire survey'.",
                working: "\\text{precision}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Replace 'loads of' with a figure or 'a majority of'.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Add a topic sentence stating the paragraph's idea.",
                working: "\\text{topic sentence}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Result is formal, specific and objective.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "e.g. 'The survey measured student opinion of the new canteen. A majority of respondents (68%) reported that they liked the improved menu and seating.'",
            commonErrors: [
              "Polishing grammar but keeping vague informal quantifiers.",
            ],
          },
        },
        {
          id: "cile-u5-info-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are writing a report on a topic of your choice (e.g. a school survey, a science investigation, a field trip).",
          parts: [
            {
              label: "a",
              prompt:
                "Write a title and an introduction stating the purpose of the report.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Write the body: two short findings sections, each with a heading and precise vocabulary.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Write a conclusion summarising the key findings.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Add a recommendation based on your findings and explain how the headings help the reader.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Report writing",
                statement:
                  "Title → purpose → headed findings → conclusion → recommendation, in formal objective language.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Title states subject and type; introduction states purpose.",
                working: "\\text{title+purpose}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Clear and appropriately formal.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning:
                  "Two headed findings sections with precise vocabulary.",
                working: "\\text{findings}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Findings are factual and objective.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "Conclusion summarises key findings without new information.",
                working: "\\text{summary}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Concise and accurate.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "Recommendation follows logically from the findings.",
                working: "\\text{recommendation}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Headings' navigational function explained.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Explanation is clear and convincing.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) title + purpose (b) two headed factual findings sections (c) accurate summary (d) logical recommendation + headings explained",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Clear title and purpose.",
                part: "a",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "a" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Headed factual findings.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Unstructured or informal.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Accurate summary.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "New information or missing.",
                part: "c",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor:
                  "Logical recommendation and clear headings explanation.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial.",
                part: "d",
              },
            ],
            commonErrors: [
              "In (b) adding opinions or new claims instead of reporting findings.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cile-u5-expository-notes",
      title: "Expository and information writing — revision notes",
      summary:
        "Process explanations, report structure, technical vocabulary and organisation.",
      sections: [
        {
          heading: "Process explanations",
          body: "Introduce → sequence → detail → conclude. Chronological order, connectives ('first', 'then', 'finally'), precise technical terms.",
        },
        {
          heading: "Information texts and reports",
          body: "Headings, one idea per paragraph, bullets for lists, formal objective tone. Reports: title, intro, findings, conclusion.",
        },
        {
          heading: "Writing checklist",
          body: "Is the structure logical? Are technical terms defined? Is the tone formal and objective? Can the reader navigate easily?",
        },
      ],
    },
  ],
};
