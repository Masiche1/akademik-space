import type { Lesson } from "../../../types.ts";
import { mcqQ, openQ } from "../helpers.ts";

export const lesson23: Lesson = {
  id: "pypa-u2-lesson-2-3",
  code: "2-3",
  title: "Critique and Reflection",
  goal: "I CAN give and receive constructive feedback and reflect on how to improve creative work.",
  standards: [
    "PYP Arts: Reflecting",
    "PYP Arts: Responding",
    "PYP transdisciplinary theme: How We Express Ourselves",
  ],
  vocabulary: [
    {
      term: "Critique",
      definition:
        "A structured discussion about strengths and improvements in artwork.",
    },
    { term: "Feedback", definition: "Information about how work is received." },
    {
      term: "Reflection",
      definition:
        "Thinking about what worked, what did not and what to do next.",
    },
    { term: "Strength", definition: "Something the work does well." },
    {
      term: "Improvement",
      definition: "A specific change that could make the work stronger.",
    },
    {
      term: "Growth mindset",
      definition: "Believing skills improve through practice and feedback.",
    },
  ],
  concepts: [
    {
      id: "pypa-u2-constructive-feedback",
      title: "Constructive feedback",
      skill:
        "Give and receive feedback that is specific, kind and useful for improving art.",
      lesson: {
        sections: [
          {
            heading: "Feedback should build",
            body: "Constructive feedback names a strength, explains why it works and suggests a specific improvement. 'The contrast makes the face clear; try adding one more colour to the background' is more useful than 'nice' or 'change it.'",
          },
          {
            heading: "Receiving feedback",
            body: "Artists should listen without getting defensive. Not every suggestion must be used, but understanding why feedback was given helps learning. Reflection turns feedback into better choices next time.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypa-u2-l23-c1-q1",
          "foundation",
          "Which is constructive feedback?",
          [
            ["a", "That is ugly"],
            ["b", "The bold lines make it energetic; try softening one colour"],
            ["c", "You should copy me"],
            ["d", "I do not care"],
          ],
          "b",
          [
            [
              "technique",
              "Constructive feedback",
              "It names a strength and suggests a specific improvement.",
            ],
          ],
          [
            [
              "Naming strength plus specific improvement is constructive.",
              1,
              "B",
            ],
          ],
          "**(b)** The bold lines make it energetic; try softening one colour",
          ["Feedback that only criticises or commands is not constructive."],
        ),
        openQ(
          "pypa-u2-l23-c1-q2",
          "core",
          2,
          "Name two parts of constructive feedback.",
          [
            [
              "technique",
              "Feedback structure",
              "Feedback includes a strength, reason and specific improvement.",
            ],
          ],
          [
            ["Name a strength or observation.", 1, "M"],
            ["Name a specific improvement suggestion.", 1, "A"],
          ],
          "Example: 'The composition is clear; add more contrast in the corner.'",
          { commonErrors: ["Only criticising.", "Giving vague advice."] },
        ),
        openQ(
          "pypa-u2-l23-c1-q3",
          "challenge",
          3,
          "Explain why artists should reflect on feedback even if they disagree.",
          [
            [
              "principle",
              "Reflection",
              "Reflection helps artists understand intentions and possible improvements.",
            ],
            [
              "context",
              "Example",
              "A suggestion may not fit the artist's goal, but understanding it builds judgment.",
            ],
          ],
          [
            ["Feedback may reveal how others see the work.", 1, "M"],
            ["Reflecting helps decide what to accept or reject.", 1, "M"],
            ["Conclude that reflection supports artistic growth.", 1, "A"],
          ],
          "Reflecting helps artists understand audience response and make informed choices, even when disagreeing.",
          {
            commonErrors: [
              "Rejecting all feedback automatically.",
              "Accepting all feedback without thought.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l23-c1-q4",
          "challenge",
          6,
          "Give feedback on this artwork: a portrait with a very detailed face but a blank background.",
          [
            [
              "context",
              "Artwork critique",
              "Feedback should balance strengths and improvements.",
            ],
            [
              "skill",
              "Specific feedback",
              "Link comments to visual elements and purpose.",
            ],
          ],
          [
            ["a", "Name one strength.", 1, "M"],
            ["a", "Example: detailed face shows skill and focus.", 1, "A"],
            ["b", "Name one improvement.", 1, "M"],
            [
              "b",
              "Example: add background details to give context or balance.",
              1,
              "R",
            ],
            ["c", "Explain why your feedback is constructive.", 1, "M"],
            [
              "c",
              "It names what works and gives a specific, achievable change.",
              1,
              "A",
            ],
          ],
          "(a) Detailed face. (b) Add background. (c) It balances praise and specific improvement.",
          {
            parts: [
              { label: "a", prompt: "Name one strength.", marks: 2 },
              { label: "b", prompt: "Name one improvement.", marks: 2 },
              { label: "c", prompt: "Explain constructiveness.", marks: 2 },
            ],
            commonErrors: [
              "Only praise or only criticism.",
              "Vague suggestions.",
            ],
          },
        ),
        mcqQ(
          "pypa-u2-l23-c1-q5",
          "foundation",
          "What makes feedback constructive?",
          [
            ["a", "Being as harsh as possible"],
            ["b", "Being kind, specific and helpful"],
            ["c", "Only saying nice things"],
            ["d", "Copying someone else's work"],
          ],
          "b",
          [
            [
              "technique",
              "Constructive feedback",
              "Constructive feedback is kind, specific and helps the artist improve.",
            ],
          ],
          [
            [
              "Kind + specific + helpful = constructive; harsh or vague is not.",
              1,
              "B",
            ],
          ],
          "**(b)** Being kind, specific and helpful",
          ["Confusing kindness with vagueness or harshness with honesty."],
        ),
        mcqQ(
          "pypa-u2-l23-c1-q6",
          "foundation",
          "Which comment is NOT constructive feedback?",
          [
            ["a", "The bold lines make it energetic"],
            ["b", "Try adding more detail to the background"],
            ["c", "This is terrible, redo it"],
            ["d", "The colours work well together"],
          ],
          "c",
          [
            [
              "technique",
              "Constructive feedback",
              "Harsh commands without reasons or kindness are not constructive.",
            ],
          ],
          [
            [
              "'Terrible' gives no specific, kind guidance; the others do.",
              1,
              "B",
            ],
          ],
          "**(c)** This is terrible, redo it",
          ["Thinking harsh criticism equals honesty."],
        ),
        mcqQ(
          "pypa-u2-l23-c1-q7",
          "core",
          "In feedback, what is a 'strength'?",
          [
            ["a", "Something the work does well"],
            ["b", "A mistake to fix"],
            ["c", "The artist's age"],
            ["d", "The price of materials"],
          ],
          "a",
          [
            [
              "definition",
              "Strength",
              "A strength is something the artwork does well that should be kept.",
            ],
          ],
          [["Strengths are positives worth keeping, not problems.", 1, "B"]],
          "**(a)** Something the work does well",
          ["Confusing strengths with weaknesses."],
        ),
        mcqQ(
          "pypa-u2-l23-c1-q8",
          "core",
          "How should an artist receive feedback?",
          [
            ["a", "Ignore it completely"],
            ["b", "Listen calmly and think about whether to use it"],
            ["c", "Get angry immediately"],
            ["d", "Agree with everything automatically"],
          ],
          "b",
          [
            [
              "principle",
              "Receiving feedback",
              "Artists should listen openly, reflect and decide what fits their goals.",
            ],
          ],
          [
            [
              "Calm listening plus reflection leads to better decisions than ignoring or automatic agreement.",
              1,
              "B",
            ],
          ],
          "**(b)** Listen calmly and think about whether to use it",
          ["Thinking all feedback must be accepted or rejected."],
        ),
        mcqQ(
          "pypa-u2-l23-c1-q9",
          "challenge",
          "Why might an artist benefit from feedback even when they disagree with it?",
          [
            ["a", "Feedback is always correct"],
            ["b", "It reveals how the audience sees the work"],
            ["c", "It removes the need to think"],
            ["d", "It proves the artist is wrong"],
          ],
          "b",
          [
            [
              "principle",
              "Audience perception",
              "Feedback shows how others receive the work, informing future choices.",
            ],
          ],
          [
            [
              "Feedback reveals audience perception even when the artist keeps their vision.",
              1,
              "B",
            ],
          ],
          "**(b)** It reveals how the audience sees the work",
          ["Thinking disagreement means feedback is useless."],
        ),
        {
          id: "pypa-u2-l23-c1-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A teacher gives feedback on a student's artwork with 2 strengths and 1 improvement suggestion. (a) How many strengths were given? (b) How many comments in total were given?",
          response: {
            type: "numeric",
            parts: [
              { label: "Strengths", answer: 2 },
              { label: "Total comments", answer: 3 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Counting feedback",
                statement:
                  "Feedback parts can be counted and combined to find totals.",
              },
            ],
            steps: [
              {
                reasoning: "Read the number of strengths: 2.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Add strengths and improvement: 2 + 1 = 3.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 2 (b) 3",
            commonErrors: [
              "Adding strengths twice.",
              "Confusing strengths with improvements.",
            ],
          },
        },
        openQ(
          "pypa-u2-l23-c1-q11",
          "core",
          2,
          "Name two rules for giving kind, useful feedback to a classmate.",
          [
            [
              "technique",
              "Giving feedback",
              "Good feedback is kind, specific, balanced and helpful.",
            ],
          ],
          [
            ["Name one rule such as start with a strength.", 1, "M"],
            ["Name a second such as be specific or suggest a fix.", 1, "A"],
          ],
          "Examples: start positive, be specific, suggest an improvement, use kind words.",
          {
            commonErrors: [
              "Only naming one rule.",
              "Rules that encourage meanness.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l23-c1-q12",
          "core",
          2,
          "Describe how you would give feedback on a classmate's drawing.",
          [
            [
              "skill",
              "Giving feedback",
              "Describe what works, what could improve, and how to say it kindly.",
            ],
          ],
          [
            ["Name one observation or strength.", 1, "M"],
            ["Give one specific, kind suggestion for improvement.", 1, "A"],
          ],
          "Example: 'I like how the sky is blue; maybe add shadows so the house looks 3D.'",
          {
            commonErrors: [
              "Only criticising.",
              "Vague comments like 'make it better'.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l23-c1-q13",
          "challenge",
          3,
          "Explain why feedback should name what works, not only problems.",
          [
            [
              "principle",
              "Balanced feedback",
              "Naming strengths tells artists what to keep and builds confidence.",
            ],
          ],
          [
            ["Strengths show what to keep doing.", 1, "M"],
            ["Only problems can discourage and hide good choices.", 1, "M"],
            [
              "Conclude balanced feedback guides better than criticism alone.",
              1,
              "A",
            ],
          ],
          "Naming strengths tells artists what to keep; criticism alone can discourage and miss what works.",
          {
            commonErrors: [
              "Thinking only problems matter.",
              "Ignoring confidence effects.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l23-c1-q14",
          "challenge",
          3,
          "Compare 'nice job' with 'the bright colours make it feel happy; try adding shadows for depth'. Which helps more, and why?",
          [
            [
              "comparison",
              "Vague vs specific feedback",
              "Specific feedback explains why and what to change; vague praise does not guide.",
            ],
          ],
          [
            ["'Nice job' is kind but gives no direction.", 1, "M"],
            [
              "The specific comment explains the effect and suggests a fix.",
              1,
              "M",
            ],
            [
              "Conclude specific feedback helps the artist improve more.",
              1,
              "A",
            ],
          ],
          "The specific feedback helps more because it explains the effect and suggests an achievable change.",
          {
            commonErrors: [
              "Thinking all praise is equal.",
              "Ignoring the 'what to change' part.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l23-c1-q15",
          "challenge",
          6,
          "Give feedback on this poem: it has a great rhyme but the meaning is unclear.",
          [
            [
              "context",
              "Poem critique",
              "Feedback should balance strengths (rhyme) and improvements (clarity).",
            ],
            [
              "skill",
              "Constructive feedback",
              "Link comments to specific elements and suggest fixes.",
            ],
          ],
          [
            ["a", "Name one strength of the poem.", 1, "M"],
            ["a", "Example: the rhyming words make it musical.", 1, "A"],
            ["b", "Name one area for improvement.", 1, "M"],
            ["b", "Example: the meaning is hard to follow.", 1, "R"],
            ["c", "Suggest one specific way to improve clarity.", 1, "M"],
            [
              "c",
              "Example: add a clearer first line that states the main idea.",
              1,
              "A",
            ],
          ],
          "(a) Rhyming words. (b) Unclear meaning. (c) Add a clearer opening line.",
          {
            parts: [
              { label: "a", prompt: "Name one strength.", marks: 2 },
              { label: "b", prompt: "Name one improvement.", marks: 2 },
              { label: "c", prompt: "Suggest one fix.", marks: 2 },
            ],
            commonErrors: [
              "Only praising or only criticising.",
              "No specific suggestion.",
            ],
          },
        ),
        mcqQ(
          "pypa-u2-l23-c1-q16",
          "challenge",
          "What should an artist do if they disagree with feedback?",
          [
            ["a", "Ignore it completely"],
            ["b", "Think about it and decide what fits their goal"],
            ["c", "Accept it without thinking"],
            ["d", "Get angry at the giver"],
          ],
          "b",
          [
            [
              "principle",
              "Reflection",
              "Artists should reflect on feedback and make informed choices.",
            ],
          ],
          [["Reflecting lets artists decide what serves their goals.", 1, "B"]],
          "**(b)** Think about it and decide what fits their goal",
          ["Thinking feedback must be fully accepted or rejected."],
        ),
      ],
    },
    {
      id: "pypa-u2-artistic-reflection",
      title: "Reflection and improvement",
      skill:
        "Reflect on artistic processes and outcomes to set goals and improve future work.",
      lesson: {
        sections: [
          {
            heading: "Reflect on process and product",
            body: "Reflection asks: What was my idea? What worked? What was hard? What will I try next? Artists reflect on both the **process** (how they made it) and the **product** (the finished work). This builds metacognition and confidence.",
          },
          {
            heading: "Set small goals",
            body: "Improvement goals should be specific and achievable, such as 'use three colours' or 'keep the beat for the whole song.' Small goals make practice focused. Celebrating progress encourages persistence.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypa-u2-l23-c2-q1",
          "foundation",
          "What does artistic reflection include?",
          [
            ["a", "Only whether you liked the final work"],
            ["b", "Thinking about process, challenges and next steps"],
            ["c", "Copying another artist exactly"],
            ["d", "Ignoring mistakes"],
          ],
          "b",
          [
            [
              "definition",
              "Reflection",
              "Reflection considers process, outcomes and future goals.",
            ],
          ],
          [
            [
              "Reflection includes process, challenges and next steps, not just liking.",
              1,
              "B",
            ],
          ],
          "**(b)** Thinking about process, challenges and next steps",
          ["Thinking reflection is only about liking."],
        ),
        openQ(
          "pypa-u2-l23-c2-q2",
          "core",
          2,
          "Name two questions an artist can ask during reflection.",
          [
            [
              "skill",
              "Reflection questions",
              "Questions might include what worked, what was hard and what to try next.",
            ],
          ],
          [
            ["Name a process question such as 'What was hard?'.", 1, "M"],
            [
              "Name a product or next-step question such as 'What will I improve?'.",
              1,
              "A",
            ],
          ],
          "Examples: 'What worked?', 'What was difficult?', 'What will I try next?', 'Did I meet my goal?'",
          {
            commonErrors: [
              "Only asking if you liked it.",
              "Naming one question only.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l23-c2-q3",
          "challenge",
          3,
          "Explain why small, specific goals improve artistic skills better than vague goals.",
          [
            [
              "principle",
              "Goal setting",
              "Specific goals guide practice and make progress measurable.",
            ],
          ],
          [
            [
              "Vague goals like 'get better' do not show what to practise.",
              1,
              "M",
            ],
            ["Specific goals like 'use three colours' focus effort.", 1, "M"],
            ["Conclude that clear goals support improvement.", 1, "A"],
          ],
          "Specific goals direct practice and make progress easier to see than vague intentions.",
          {
            commonErrors: [
              "Choosing unrealistic goals.",
              "Setting no goals at all.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l23-c2-q4",
          "challenge",
          6,
          "Reflect on a recent art piece you made.",
          [
            [
              "skill",
              "Artistic reflection",
              "Reflection covers idea, process, outcome and next goal.",
            ],
            [
              "context",
              "Personal artwork",
              "Answers should be honest and specific.",
            ],
          ],
          [
            ["a", "State your original idea or goal.", 1, "M"],
            ["a", "Example: 'I wanted to show a calm forest.'", 1, "A"],
            ["b", "Describe one thing that worked and one challenge.", 1, "M"],
            ["b", "Example: colours worked; shading was hard.", 1, "R"],
            ["c", "Set one small goal for next time.", 1, "M"],
            ["c", "Example: 'I will practise blending two colours.'", 1, "A"],
          ],
          "(a) Calm forest idea. (b) Colours worked; shading hard. (c) Practise blending.",
          {
            parts: [
              { label: "a", prompt: "State original idea/goal.", marks: 2 },
              {
                label: "b",
                prompt: "One success and one challenge.",
                marks: 2,
              },
              { label: "c", prompt: "Set one small goal.", marks: 2 },
            ],
            commonErrors: ["No original goal.", "Goal too vague."],
          },
        ),
        mcqQ(
          "pypa-u2-l23-c2-q5",
          "foundation",
          "What is artistic reflection?",
          [
            ["a", "Only deciding if you liked the final work"],
            ["b", "Thinking about the process, challenges and next steps"],
            ["c", "Copying a famous artist"],
            ["d", "Throwing away mistakes"],
          ],
          "b",
          [
            [
              "definition",
              "Reflection",
              "Reflection considers how the work was made, what happened and what to try next.",
            ],
          ],
          [
            [
              "Reflection covers process, challenges and goals, not just liking.",
              1,
              "B",
            ],
          ],
          "**(b)** Thinking about the process, challenges and next steps",
          ["Thinking reflection is only about liking."],
        ),
        mcqQ(
          "pypa-u2-l23-c2-q6",
          "foundation",
          "Which is a good reflection question after finishing artwork?",
          [
            ["a", "Is it pretty?"],
            ["b", "What will I try differently next time?"],
            ["c", "Who else made art?"],
            ["d", "How much did it cost?"],
          ],
          "b",
          [
            [
              "skill",
              "Reflection questions",
              "Good questions focus on process, challenges and improvement.",
            ],
          ],
          [
            [
              "'What next?' guides improvement; 'is it pretty' is only liking.",
              1,
              "B",
            ],
          ],
          "**(b)** What will I try differently next time?",
          ["Confusing reflection with simple judgement."],
        ),
        mcqQ(
          "pypa-u2-l23-c2-q7",
          "core",
          "What is the difference between the 'process' and the 'product' in reflection?",
          [
            ["a", "They are the same thing"],
            ["b", "Process is how you made it; product is the finished work"],
            ["c", "Process is the idea; product is the price"],
            ["d", "Process is art; product is maths"],
          ],
          "b",
          [
            [
              "definition",
              "Process vs product",
              "Process = steps taken; product = the finished artwork itself.",
            ],
          ],
          [["Process is making; product is the result.", 1, "B"]],
          "**(b)** Process is how you made it; product is the finished work",
          ["Confusing how art is made with the finished piece."],
        ),
        mcqQ(
          "pypa-u2-l23-c2-q8",
          "core",
          "Why are small, specific goals better than vague goals for improving art?",
          [
            ["a", "They are easier to achieve"],
            ["b", "They focus practice and make progress visible"],
            ["c", "They require no effort"],
            ["d", "They guarantee success"],
          ],
          "b",
          [
            [
              "principle",
              "Goal setting",
              "Specific goals direct effort and let you see improvement.",
            ],
          ],
          [
            [
              "Specific goals guide practice; vague goals give no direction.",
              1,
              "B",
            ],
          ],
          "**(b)** They focus practice and make progress visible",
          ["Thinking vague goals are equally useful."],
        ),
        mcqQ(
          "pypa-u2-l23-c2-q9",
          "challenge",
          "Why should artists reflect on their mistakes?",
          [
            ["a", "To feel bad about them"],
            ["b", "To learn what went wrong and how to improve"],
            ["c", "To hide them forever"],
            ["d", "To blame others"],
          ],
          "b",
          [
            [
              "principle",
              "Learning from mistakes",
              "Reflecting on errors turns them into lessons for next time.",
            ],
          ],
          [
            [
              "Mistakes become learning when analysed; hiding or blaming does not help.",
              1,
              "B",
            ],
          ],
          "**(b)** To learn what went wrong and how to improve",
          ["Thinking mistakes should be ignored."],
        ),
        {
          id: "pypa-u2-l23-c2-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "An artist set 3 goals for a project. They achieved 2 goals and are still working on 1. (a) How many goals were achieved? (b) How many goals were set in total?",
          response: {
            type: "numeric",
            parts: [
              { label: "Goals achieved", answer: 2 },
              { label: "Total goals", answer: 3 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Tracking goals",
                statement:
                  "Goal progress can be counted: achieved goals plus remaining goals equal total goals.",
              },
            ],
            steps: [
              {
                reasoning: "Read the number of achieved goals: 2.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Read the total goals set: 3.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 2 (b) 3",
            commonErrors: [
              "Adding achieved and remaining instead of reading totals.",
              "Swapping the two answers.",
            ],
          },
        },
        openQ(
          "pypa-u2-l23-c2-q11",
          "core",
          2,
          "Name two things an artist should reflect on after finishing a piece of art.",
          [
            [
              "skill",
              "Artistic reflection",
              "Reflection covers idea, process, outcome and next steps.",
            ],
          ],
          [
            [
              "Name one reflection point such as what worked or was hard.",
              1,
              "M",
            ],
            [
              "Name a second such as next goal or whether the idea was achieved.",
              1,
              "A",
            ],
          ],
          "Examples: 'What worked?', 'What was difficult?', 'Did I meet my goal?', 'What next?'",
          {
            commonErrors: [
              "Only reflecting on liking it.",
              "Naming only one point.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l23-c2-q12",
          "core",
          2,
          "Describe how reflection can help an artist enjoy art more.",
          [
            [
              "principle",
              "Reflection and enjoyment",
              "Understanding what works builds confidence and makes creating rewarding.",
            ],
          ],
          [
            ["Reflection shows progress, which builds confidence.", 1, "M"],
            [
              "Knowing what to improve makes next work more satisfying.",
              1,
              "A",
            ],
          ],
          "Reflection reveals progress and clear next steps, making art feel rewarding rather than frustrating.",
          {
            commonErrors: [
              "Thinking reflection only finds faults.",
              "Ignoring confidence effects.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l23-c2-q13",
          "challenge",
          3,
          "Explain how a 'growth mindset' changes how an artist sees mistakes.",
          [
            [
              "principle",
              "Growth mindset",
              "Believing skills improve through practice turns mistakes into learning chances.",
            ],
          ],
          [
            [
              "A growth mindset sees mistakes as information, not failure.",
              1,
              "M",
            ],
            ["It encourages trying again with adjustments.", 1, "M"],
            [
              "Conclude this attitude supports improvement and enjoyment.",
              1,
              "A",
            ],
          ],
          "Growth mindset treats mistakes as learning opportunities, encouraging practice and improvement.",
          {
            commonErrors: [
              "Thinking talent is fixed.",
              "Ignoring the role of practice.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l23-c2-q14",
          "challenge",
          3,
          "Compare reflecting alone versus discussing your artwork with a partner. What does each offer?",
          [
            [
              "comparison",
              "Solo vs shared reflection",
              "Solo reflection is private and honest; partner reflection adds new perspectives.",
            ],
          ],
          [
            ["Solo reflection allows honest self-assessment.", 1, "M"],
            ["Partner discussion offers outside views and questions.", 1, "M"],
            ["Conclude both can be useful at different times.", 1, "A"],
          ],
          "Solo gives honest self-view; partner adds fresh perspectives — both support growth.",
          {
            commonErrors: [
              "Saying one is always better.",
              "Ignoring the value of outside views.",
            ],
          },
        ),
        openQ(
          "pypa-u2-l23-c2-q15",
          "challenge",
          6,
          "Reflect on a performance you recently gave: what worked, what was hard, and your next goal.",
          [
            [
              "skill",
              "Performance reflection",
              "Reflection covers what worked, challenges and improvement goals.",
            ],
            [
              "context",
              "Personal performance",
              "Answers should be honest and specific.",
            ],
          ],
          [
            ["a", "Describe one thing that worked well.", 1, "M"],
            [
              "a",
              "Example: 'I kept the beat and smiled at the audience.'",
              1,
              "A",
            ],
            ["b", "Describe one challenge you faced.", 1, "M"],
            ["b", "Example: 'I forgot part of the second verse.'", 1, "R"],
            ["c", "Set one small goal for next time.", 1, "M"],
            ["c", "Example: 'I will practise the second verse daily.'", 1, "A"],
          ],
          "(a) Kept beat, smiled. (b) Forgot second verse. (c) Practise verse daily.",
          {
            parts: [
              { label: "a", prompt: "One thing that worked.", marks: 2 },
              { label: "b", prompt: "One challenge.", marks: 2 },
              { label: "c", prompt: "Set one goal.", marks: 2 },
            ],
            commonErrors: ["No honest challenge.", "Goal too vague."],
          },
        ),
        mcqQ(
          "pypa-u2-l23-c2-q16",
          "challenge",
          "Which is the best improvement goal for an artist?",
          [
            ["a", "Get better at art"],
            ["b", "Practise blending two colours for 5 minutes each day"],
            ["c", "Be the best artist ever"],
            ["d", "Make a perfect artwork"],
          ],
          "b",
          [
            [
              "principle",
              "Specific goals",
              "Small, measurable goals guide focused practice.",
            ],
          ],
          [
            [
              "A specific daily practice goal is achievable and measurable; vague goals are not.",
              1,
              "B",
            ],
          ],
          "**(b)** Practise blending two colours for 5 minutes each day",
          ["Choosing vague or unrealistic goals."],
        ),
      ],
    },
  ],
};
