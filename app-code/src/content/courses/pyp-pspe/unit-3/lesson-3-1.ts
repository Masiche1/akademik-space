import type { Lesson } from "../../../types.ts";
import { mcqQ, ms, openQ } from "../helpers.ts";

export const lesson31: Lesson = {
  id: "pyppe-u3-lesson-3-1",
  code: "3-1",
  title: "Learning to Learn",
  goal: "I CAN use effective learning strategies, set goals and reflect on how I learn best.",
  standards: [
    "PYP approaches to learning: Learning to learn",
    "PYP approaches to learning: Thinking",
    "PYP transdisciplinary theme: How the World Works",
  ],
  vocabulary: [
    {
      term: "Learning strategy",
      definition:
        "A method that helps you learn, such as practice, review or teaching others.",
    },
    {
      term: "Metacognition",
      definition: "Thinking about your own thinking and learning.",
    },
    { term: "Goal", definition: "Something you want to achieve." },
    {
      term: "Practice",
      definition: "Repeating an activity to improve skill or memory.",
    },
    {
      term: "Review",
      definition: "Looking back at learned material to strengthen memory.",
    },
    {
      term: "Reflection",
      definition: "Thinking about what worked and what to try next.",
    },
  ],
  concepts: [
    {
      id: "pyppe-u3-learning-strategies",
      title: "Learning strategies",
      skill:
        "Use practice, review, organisation and teaching to improve learning.",
      lesson: {
        sections: [
          {
            heading: "Strategies make learning stick",
            body: "Effective learners use strategies such as practising, reviewing notes, breaking tasks into steps, using visuals and teaching others. Strategies turn effort into progress. The best strategy is the one that helps you understand and remember.",
          },
          {
            heading: "Organisation supports focus",
            body: "A tidy workspace, clear goals and manageable steps reduce stress. Checking understanding along the way prevents confusion. Learning is not just time spent; it is using the right methods for the task.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pyppe-u3-l31-c1-q1",
          "foundation",
          "Which is an effective learning strategy?",
          [
            ["a", "Cramming everything the night before"],
            ["b", "Practising and reviewing regularly"],
            ["c", "Only reading without doing"],
            ["d", "Avoiding mistakes at all costs"],
          ],
          "b",
          [
            [
              "principle",
              "Learning strategies",
              "Regular practice and review improve memory and understanding.",
            ],
          ],
          [
            [
              "Practice and review spread learning and strengthen memory.",
              1,
              "B",
            ],
          ],
          "**(b)** Practising and reviewing regularly",
          ["Choosing strategies that do not support retention."],
        ),
        openQ(
          "pyppe-u3-l31-c1-q2",
          "core",
          2,
          "Name two learning strategies and explain when each is useful.",
          [
            [
              "definition",
              "Learning strategies",
              "Strategies include practice, review, visuals and teaching others.",
            ],
          ],
          [
            ["Name one strategy such as practice or review.", 1, "M"],
            ["Explain when it helps, such as for skills or memory.", 1, "A"],
          ],
          "Example: practice helps skills; review helps memory; teaching helps understanding.",
          {
            commonErrors: ["Strategies without context.", "Only one strategy."],
          },
        ),
        openQ(
          "pyppe-u3-l31-c1-q3",
          "challenge",
          3,
          "Explain why breaking a big task into smaller steps helps learning.",
          [
            [
              "principle",
              "Task management",
              "Small steps reduce overwhelm and make progress visible.",
            ],
          ],
          [
            ["Big tasks can feel impossible and cause avoidance.", 1, "M"],
            [
              "Small steps create momentum and allow checking understanding.",
              1,
              "M",
            ],
            ["Conclude that chunking supports focus and confidence.", 1, "A"],
          ],
          "Breaking tasks into steps reduces overwhelm, supports focus and makes progress visible.",
          {
            commonErrors: [
              "Trying to do everything at once.",
              "No plan or checkpoints.",
            ],
          },
        ),
        openQ(
          "pyppe-u3-l31-c1-q4",
          "challenge",
          6,
          "A student struggles to learn multiplication tables.",
          [
            [
              "context",
              "Learning challenge",
              "Strategies can address memory, practice and motivation.",
            ],
          ],
          [
            ["a", "Name two strategies to try.", 1, "M"],
            [
              "a",
              "Examples: flashcards, songs, teaching others, short daily practice.",
              1,
              "A",
            ],
            ["b", "Explain why regular short practice helps.", 1, "M"],
            [
              "b",
              "Short sessions reduce overload and strengthen memory over time.",
              1,
              "R",
            ],
            ["c", "Suggest one way to stay motivated.", 1, "M"],
            ["c", "Example: track progress or celebrate small wins.", 1, "A"],
          ],
          "(a) Flashcards/practice. (b) Short sessions build memory. (c) Track progress.",
          {
            parts: [
              { label: "a", prompt: "Name two strategies.", marks: 2 },
              { label: "b", prompt: "Explain regular practice.", marks: 2 },
              { label: "c", prompt: "Suggest motivation.", marks: 2 },
            ],
            commonErrors: ["Cramming only.", "No progress tracking."],
          },
        ),
        mcqQ(
          "pyppe-u3-l31-c1-q5",
          "foundation",
          "Which is an effective way to remember new words?",
          [
            ["a", "Practise them in short sessions over several days"],
            ["b", "Read them once the night before"],
            ["c", "Avoid practising altogether"],
            ["d", "Only look at them once"],
          ],
          "a",
          [
            [
              "principle",
              "Spaced practice",
              "Regular short practice strengthens memory better than cramming.",
            ],
          ],
          [["Spaced repetition builds lasting memory.", 1, "B"]],
          "**(a)** Practise them in short sessions over several days",
          ["Choosing strategies that do not support retention."],
        ),
        mcqQ(
          "pyppe-u3-l31-c1-q6",
          "core",
          "Why does reviewing notes help learning?",
          [
            ["a", "It strengthens memory and reveals what is unclear"],
            ["b", "It replaces learning"],
            ["c", "It makes notes unnecessary"],
            ["d", "It only helps before tests"],
          ],
          "a",
          [
            [
              "definition",
              "Review",
              "Review looks back at material to strengthen memory.",
            ],
          ],
          [["Reviewing consolidates memory and highlights gaps.", 1, "B"]],
          "**(a)** It strengthens memory and reveals what is unclear",
          ["Thinking review is only for tests."],
        ),
        mcqQ(
          "pyppe-u3-l31-c1-q7",
          "foundation",
          "Teaching something to a friend can help because...",
          [
            ["a", "Explaining forces you to understand it clearly"],
            ["b", "Friends do all the work"],
            ["c", "It replaces practice"],
            ["d", "It is only for teachers"],
          ],
          "a",
          [
            [
              "technique",
              "Teaching others",
              "Explaining to others tests and deepens understanding.",
            ],
          ],
          [
            [
              "Teaching exposes gaps and strengthens your own understanding.",
              1,
              "B",
            ],
          ],
          "**(a)** Explaining forces you to understand it clearly",
          ["Thinking teaching others is only their benefit."],
        ),
        mcqQ(
          "pyppe-u3-l31-c1-q8",
          "core",
          "Why is a tidy workspace helpful for learning?",
          [
            ["a", "It reduces distractions and supports focus"],
            ["b", "It makes no difference"],
            ["c", "It only matters for adults"],
            ["d", "It removes the need to learn"],
          ],
          "a",
          [
            [
              "principle",
              "Organisation",
              "A tidy workspace reduces distractions and supports focus.",
            ],
          ],
          [["Organisation lowers stress and helps concentration.", 1, "B"]],
          "**(a)** It reduces distractions and supports focus",
          ["Underestimating environment's effect."],
        ),
        mcqQ(
          "pyppe-u3-l31-c1-q9",
          "challenge",
          "Why is checking understanding along the way better than waiting until the end?",
          [
            ["a", "Confusion can be fixed early before it grows"],
            ["b", "Checking wastes time"],
            ["c", "End checks are always better"],
            ["d", "Understanding never changes"],
          ],
          "a",
          [
            [
              "principle",
              "Ongoing checking",
              "Regular checks prevent small confusion becoming big problems.",
            ],
          ],
          [
            [
              "Early detection allows correction while learning continues.",
              1,
              "B",
            ],
          ],
          "**(a)** Confusion can be fixed early before it grows",
          ["Thinking mistakes can wait."],
        ),
        mcqQ(
          "pyppe-u3-l31-c1-q10",
          "core",
          "Using visuals such as diagrams helps learning because...",
          [
            ["a", "Pictures make ideas easier to see and remember"],
            ["b", "Visuals replace thinking"],
            ["c", "Diagrams are only for art"],
            ["d", "Words are always better"],
          ],
          "a",
          [
            [
              "technique",
              "Visual learning",
              "Visuals support understanding and memory of ideas.",
            ],
          ],
          [["Visual representations aid comprehension and recall.", 1, "B"]],
          "**(a)** Pictures make ideas easier to see and remember",
          ["Thinking visuals are decorative only."],
        ),
        openQ(
          "pyppe-u3-l31-c1-q11",
          "core",
          2,
          "Name two learning strategies and say which type of task each suits best.",
          [
            [
              "definition",
              "Learning strategies",
              "Different strategies suit different tasks.",
            ],
          ],
          [
            ["Name one strategy such as practice or review.", 1, "M"],
            ["Match it to a task, such as skills or memory.", 1, "A"],
          ],
          "Example: practice for sports skills; review for remembering facts.",
          {
            commonErrors: [
              "Strategies without task match.",
              "Only one strategy.",
            ],
          },
        ),
        openQ(
          "pyppe-u3-l31-c1-q12",
          "core",
          3,
          "Explain why learning is not just time spent.",
          [
            [
              "principle",
              "Effective learning",
              "Using the right methods matters more than hours alone.",
            ],
          ],
          [
            ["Hours without strategy may not produce understanding.", 1, "M"],
            ["Right methods make time productive.", 1, "M"],
            ["Conclude that strategy plus time equals real learning.", 1, "A"],
          ],
          "Learning depends on using effective methods, not just spending time.",
          {
            commonErrors: [
              "Thinking more hours always helps.",
              "Ignoring strategy.",
            ],
          },
        ),
        openQ(
          "pyppe-u3-l31-c1-q13",
          "challenge",
          4,
          "A student studies for a test by re-reading notes four times in one evening and still forgets most of it.",
          [
            [
              "context",
              "Ineffective study",
              "Massed re-reading is weaker than spaced, active strategies.",
            ],
            [
              "principle",
              "Study strategies",
              "Spaced practice and active recall beat passive re-reading.",
            ],
          ],
          [
            ["a", "Name two problems with this approach.", 1, "M"],
            [
              "a",
              "Examples: no spacing, passive re-reading, no checking.",
              1,
              "A",
            ],
            ["b", "Suggest two better strategies.", 1, "M"],
            [
              "b",
              "Examples: study a little each day, test yourself, teach a friend.",
              1,
              "R",
            ],
          ],
          "(a) No spacing/passive reading. (b) Daily practice, self-testing.",
          {
            parts: [
              { label: "a", prompt: "Name two problems.", marks: 2 },
              { label: "b", prompt: "Suggest two strategies.", marks: 2 },
            ],
            commonErrors: [
              "Blaming only memory.",
              "Same ineffective method suggested.",
            ],
          },
        ),
        openQ(
          "pyppe-u3-l31-c1-q14",
          "challenge",
          6,
          "Create a study plan for learning 10 new spellings.",
          [
            [
              "skill",
              "Study planning",
              "A good plan spaces practice and includes checking.",
            ],
            [
              "context",
              "Spelling plan",
              "The plan should cover the week before a test.",
            ],
          ],
          [
            ["a", "Name two study strategies to use.", 1, "M"],
            [
              "a",
              "Examples: write each word, use them in sentences, quiz yourself.",
              1,
              "A",
            ],
            ["b", "Explain how spacing helps.", 1, "M"],
            [
              "b",
              "Practising a little each day strengthens memory better than one session.",
              1,
              "R",
            ],
            ["c", "Suggest one way to check progress.", 1, "M"],
            [
              "c",
              "Example: weekly self-test or ask someone to quiz you.",
              1,
              "A",
            ],
          ],
          "(a) Write/quizzing. (b) Spacing strengthens memory. (c) Self-test.",
          {
            parts: [
              { label: "a", prompt: "Name two strategies.", marks: 2 },
              { label: "b", prompt: "Explain spacing.", marks: 2 },
              { label: "c", prompt: "Suggest progress check.", marks: 2 },
            ],
            commonErrors: ["Cramming plan.", "No progress check."],
          },
        ),
        {
          id: "pyppe-u3-l31-c1-q15",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A student plans to learn 12 spelling words. They practise 4 words on Monday and 5 words on Tuesday. (a) How many words have they practised so far? (b) How many words remain to be practised?",
          parts: [
            { label: "a", prompt: "Words practised so far.", marks: 1 },
            { label: "b", prompt: "Words remaining.", marks: 1 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 9 },
              { label: "b", answer: 3 },
            ],
          },
          markscheme: ms(
            [
              [
                "method",
                "Adding and subtracting",
                "Add practised words; subtract from the total.",
              ],
            ],
            [
              ["a", "4 plus 5 words gives 9 practised.", 1, "M"],
              ["b", "12 total minus 9 practised gives 3 remaining.", 1, "M"],
            ],
            "(a) 9 words; (b) 3 words",
            ["Adding instead of subtracting for part b."],
          ),
        },
        {
          id: "pyppe-u3-l31-c1-q16",
          difficulty: "core",
          totalMarks: 2,
          stem: "A study plan uses 15 minutes of practice each day for 5 days. (a) How many minutes of practice is planned in total? (b) If the student only practises 4 days, how many minutes do they miss?",
          parts: [
            { label: "a", prompt: "Total planned minutes.", marks: 1 },
            { label: "b", prompt: "Minutes missed.", marks: 1 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 75, unit: "minutes" },
              { label: "b", answer: 15, unit: "minutes" },
            ],
          },
          markscheme: ms(
            [
              [
                "method",
                "Multiplying and subtracting",
                "Multiply minutes by days; one missed day loses 15 minutes.",
              ],
            ],
            [
              ["a", "15 minutes by 5 days gives 75 minutes total.", 1, "M"],
              ["b", "Missing one day loses 15 minutes of practice.", 1, "M"],
            ],
            "(a) 75 minutes; (b) 15 minutes",
            ["Using the wrong number of days."],
          ),
        },
      ],
    },
    {
      id: "pyppe-u3-metacognition",
      title: "Metacognition and goals",
      skill:
        "Reflect on learning, set realistic goals and adjust strategies based on what works.",
      lesson: {
        sections: [
          {
            heading: "Think about thinking",
            body: "**Metacognition** means noticing how you learn. Ask: What worked? What confused me? When do I focus best? This awareness helps choose strategies and environments that support learning.",
          },
          {
            heading: "Goals guide effort",
            body: "Clear goals such as 'learn five new words today' are easier to work toward than 'get better.' After trying, reflect and adjust: maybe you need more practice, a different strategy or help. Goals plus reflection create a learning cycle.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pyppe-u3-l31-c2-q1",
          "foundation",
          "What is metacognition?",
          [
            ["a", "Thinking about your own thinking"],
            ["b", "Memorising facts only"],
            ["c", "Avoiding reflection"],
            ["d", "Copying answers"],
          ],
          "a",
          [
            [
              "definition",
              "Metacognition",
              "Metacognition is thinking about how you think and learn.",
            ],
          ],
          [
            [
              "Metacognition involves awareness of learning processes, not just memorisation.",
              1,
              "B",
            ],
          ],
          "**(a)** Thinking about your own thinking",
          ["Confusing metacognition with memorisation."],
        ),
        openQ(
          "pyppe-u3-l31-c2-q2",
          "core",
          2,
          "Name two questions for metacognitive reflection.",
          [
            [
              "skill",
              "Reflection questions",
              "Questions might include what worked, what was hard and what to change.",
            ],
          ],
          [
            ["Name a process question such as 'What worked?'.", 1, "M"],
            [
              "Name a strategy question such as 'What will I try next?'.",
              1,
              "A",
            ],
          ],
          "Examples: 'What worked?', 'What confused me?', 'When do I focus best?', 'What will I try next?'",
          {
            commonErrors: [
              "Only asking about marks.",
              "Naming one question only.",
            ],
          },
        ),
        openQ(
          "pyppe-u3-l31-c2-q3",
          "challenge",
          3,
          "Explain why realistic goals support learning.",
          [
            [
              "principle",
              "Goal setting",
              "Realistic goals are achievable and keep motivation high.",
            ],
          ],
          [
            ["Unrealistic goals can cause discouragement.", 1, "M"],
            [
              "Realistic goals create manageable steps and visible progress.",
              1,
              "M",
            ],
            ["Conclude that achievable goals sustain effort.", 1, "A"],
          ],
          "Realistic goals are achievable, reduce discouragement and make progress visible.",
          {
            commonErrors: [
              "Goals too vague or too big.",
              "No adjustment after trying.",
            ],
          },
        ),
        openQ(
          "pyppe-u3-l31-c2-q4",
          "challenge",
          6,
          "A student wants to improve in science but does not know how.",
          [
            [
              "context",
              "Goal setting scenario",
              "The student needs a clear goal, strategy and reflection cycle.",
            ],
          ],
          [
            ["a", "Suggest one clear, realistic goal.", 1, "M"],
            [
              "a",
              "Example: 'I will review one science topic each week.'",
              1,
              "A",
            ],
            ["b", "Name one strategy to achieve it.", 1, "M"],
            ["b", "Example: summarise notes or teach a friend.", 1, "R"],
            ["c", "Explain how reflection helps adjust the plan.", 1, "M"],
            [
              "c",
              "Reflection shows what worked and what needs changing.",
              1,
              "A",
            ],
          ],
          "(a) Weekly review goal. (b) Summarise/teach. (c) Reflection adjusts plan.",
          {
            parts: [
              { label: "a", prompt: "Suggest one goal.", marks: 2 },
              { label: "b", prompt: "Name one strategy.", marks: 2 },
              { label: "c", prompt: "Explain reflection.", marks: 2 },
            ],
            commonErrors: ["Vague goal.", "No strategy or reflection."],
          },
        ),
        mcqQ(
          "pyppe-u3-l31-c2-q5",
          "foundation",
          "A good learning goal is...",
          [
            ["a", "Specific and achievable, like 'learn 5 words today'"],
            ["b", "Vague like 'get better'"],
            ["c", "Impossible to reach"],
            ["d", "Someone else's goal"],
          ],
          "a",
          [
            [
              "principle",
              "Goal setting",
              "Clear, realistic goals guide effort.",
            ],
          ],
          [["Specific achievable goals are easier to work toward.", 1, "B"]],
          "**(a)** Specific and achievable, like 'learn 5 words today'",
          ["Choosing vague or unrealistic goals."],
        ),
        mcqQ(
          "pyppe-u3-l31-c2-q6",
          "core",
          "What does 'reflecting on learning' involve?",
          [
            ["a", "Thinking about what worked and what to try next"],
            ["b", "Ignoring results completely"],
            ["c", "Only checking marks"],
            ["d", "Copying others' methods"],
          ],
          "a",
          [
            [
              "definition",
              "Reflection",
              "Reflection thinks about what worked and what to change.",
            ],
          ],
          [["Reflection examines process and guides future strategy.", 1, "B"]],
          "**(a)** Thinking about what worked and what to try next",
          ["Confusing reflection with just checking results."],
        ),
        mcqQ(
          "pyppe-u3-l31-c2-q7",
          "foundation",
          "Which question supports metacognition?",
          [
            ["a", "'When do I focus best?'"],
            ["b", "'What time is lunch?'"],
            ["c", "'Who won the game?'"],
            ["d", "'What is the weather?'"],
          ],
          "a",
          [
            [
              "skill",
              "Metacognitive questions",
              "Questions about learning process support reflection.",
            ],
          ],
          [["Asking about focus reveals how you learn best.", 1, "B"]],
          "**(a)** 'When do I focus best?'",
          ["Choosing questions unrelated to learning."],
        ),
        mcqQ(
          "pyppe-u3-l31-c2-q8",
          "core",
          "Why adjust your strategy after trying a goal?",
          [
            ["a", "Reflection shows what worked and what needs changing"],
            ["b", "Adjusting is pointless"],
            ["c", "One method always works"],
            ["d", "Strategies never need change"],
          ],
          "a",
          [
            [
              "principle",
              "Learning cycle",
              "Goal, try, reflect and adjust creates improvement.",
            ],
          ],
          [["Adjusting based on reflection improves future attempts.", 1, "B"]],
          "**(a)** Reflection shows what worked and what needs changing",
          ["Thinking one method fits all."],
        ),
        mcqQ(
          "pyppe-u3-l31-c2-q9",
          "challenge",
          "Why is 'I will get better at maths' a weaker goal than 'I will practise 10 minutes daily'?",
          [
            [
              "a",
              "The second is specific and measurable, making progress visible",
            ],
            ["b", "Both are equally good"],
            ["c", "The first is always better"],
            ["d", "Specific goals are impossible"],
          ],
          "a",
          [
            [
              "principle",
              "Specific goals",
              "Specific goals allow clear action and progress tracking.",
            ],
          ],
          [
            [
              "Measurable daily practice is clearer and trackable than vague improvement.",
              1,
              "B",
            ],
          ],
          "**(a)** The second is specific and measurable, making progress visible",
          ["Preferring vague goals."],
        ),
        mcqQ(
          "pyppe-u3-l31-c2-q10",
          "core",
          "What is a sign you should change your learning environment?",
          [
            ["a", "You keep getting distracted in the same place"],
            ["b", "You never get distracted"],
            ["c", "You learn perfectly everywhere"],
            ["d", "Environment never matters"],
          ],
          "a",
          [
            [
              "principle",
              "Metacognitive awareness",
              "Noticing what affects focus guides environment choices.",
            ],
          ],
          [
            [
              "Repeated distraction signals the environment needs adjusting.",
              1,
              "B",
            ],
          ],
          "**(a)** You keep getting distracted in the same place",
          ["Ignoring environment's effect on focus."],
        ),
        mcqQ(
          "pyppe-u3-l31-c2-q11",
          "foundation",
          "Metacognition means...",
          [
            ["a", "Thinking about your own thinking and learning"],
            ["b", "Memorising without thinking"],
            ["c", "Never reflecting"],
            ["d", "Copying answers"],
          ],
          "a",
          [
            [
              "definition",
              "Metacognition",
              "Metacognition is awareness of your own learning processes.",
            ],
          ],
          [
            [
              "Metacognition involves noticing how you think and learn.",
              1,
              "B",
            ],
          ],
          "**(a)** Thinking about your own thinking and learning",
          ["Confusing metacognition with memorisation."],
        ),
        openQ(
          "pyppe-u3-l31-c2-q12",
          "core",
          2,
          "Name two reflection questions that could help after a test.",
          [
            [
              "skill",
              "Reflection questions",
              "Questions might cover effort, understanding and strategy.",
            ],
          ],
          [
            ["Name a question such as 'What worked?'", 1, "M"],
            [
              "Name a strategy question such as 'What will I try next?'.",
              1,
              "A",
            ],
          ],
          "Example: 'What worked?' and 'What will I try differently next time?'",
          {
            commonErrors: [
              "Only asking about the score.",
              "One question only.",
            ],
          },
        ),
        openQ(
          "pyppe-u3-l31-c2-q13",
          "core",
          3,
          "Explain the learning cycle: goal, try, reflect, adjust.",
          [
            [
              "principle",
              "Learning cycle",
              "Each stage builds on the last for continuous improvement.",
            ],
          ],
          [
            ["A clear goal directs effort.", 1, "M"],
            ["Trying and reflecting reveal what works.", 1, "M"],
            ["Adjusting applies learning to the next attempt.", 1, "A"],
          ],
          "Goal, try, reflect and adjust form a cycle that improves learning.",
          { commonErrors: ["Skipping reflection.", "No adjustment step."] },
        ),
        openQ(
          "pyppe-u3-l31-c2-q14",
          "challenge",
          4,
          "A student sets a goal to 'read more' but reads zero extra books in a month.",
          [
            [
              "context",
              "Failed goal",
              "The goal was too vague to guide action.",
            ],
            [
              "principle",
              "Goal quality",
              "Vague goals lack clear actions; specific goals guide behaviour.",
            ],
          ],
          [
            ["a", "Name two problems with the goal 'read more'.", 1, "M"],
            [
              "a",
              "Examples: unclear amount, no timeframe, no measurable target.",
              1,
              "A",
            ],
            ["b", "Rewrite it as a realistic specific goal.", 1, "M"],
            ["b", "Example: 'I will read 10 pages each evening.'", 1, "R"],
          ],
          "(a) Too vague/no measure. (b) 'Read 10 pages each evening.'",
          {
            parts: [
              { label: "a", prompt: "Name two problems.", marks: 2 },
              { label: "b", prompt: "Rewrite the goal.", marks: 2 },
            ],
            commonErrors: ["Still vague rewrite.", "No identified problem."],
          },
        ),
        openQ(
          "pyppe-u3-l31-c2-q15",
          "challenge",
          6,
          "Help a student improve their handwriting.",
          [
            [
              "skill",
              "Goal and strategy",
              "Improvement needs a specific goal, practice strategy and reflection.",
            ],
            [
              "context",
              "Handwriting goal",
              "The plan should be realistic and measurable.",
            ],
          ],
          [
            ["a", "Suggest one specific, measurable goal.", 1, "M"],
            [
              "a",
              "Example: 'I will practise letters 10 minutes daily.'",
              1,
              "A",
            ],
            ["b", "Name one strategy to achieve it.", 1, "M"],
            ["b", "Example: use lined paper and check letter shapes.", 1, "R"],
            ["c", "Explain how reflection helps.", 1, "M"],
            [
              "c",
              "Checking progress shows if the strategy works or needs adjusting.",
              1,
              "A",
            ],
          ],
          "(a) Daily practice goal. (b) Lined paper/check shapes. (c) Reflection checks progress.",
          {
            parts: [
              { label: "a", prompt: "Suggest one goal.", marks: 2 },
              { label: "b", prompt: "Name one strategy.", marks: 2 },
              { label: "c", prompt: "Explain reflection.", marks: 2 },
            ],
            commonErrors: ["Vague goal.", "No reflection step."],
          },
        ),
        {
          id: "pyppe-u3-l31-c2-q16",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A student sets a goal to learn 15 new science facts. After one week they know 9. (a) How many facts do they still need to learn? (b) If they learn 2 more facts each day, how many days to reach the goal?",
          parts: [
            { label: "a", prompt: "Facts still to learn.", marks: 1 },
            { label: "b", prompt: "Days needed at 2 per day.", marks: 1 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 6 },
              { label: "b", answer: 3, unit: "days" },
            ],
          },
          markscheme: ms(
            [
              [
                "method",
                "Subtracting and dividing",
                "Subtract known from goal; divide remaining by daily rate.",
              ],
            ],
            [
              ["a", "15 goal minus 9 known gives 6 facts remaining.", 1, "M"],
              ["b", "6 facts at 2 per day gives 3 days needed.", 1, "M"],
            ],
            "(a) 6 facts; (b) 3 days",
            ["Subtracting the wrong direction or dividing incorrectly."],
          ),
        },
      ],
    },
  ],
};
