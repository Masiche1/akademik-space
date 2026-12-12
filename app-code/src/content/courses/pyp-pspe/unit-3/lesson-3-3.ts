import type { Lesson } from "../../../types.ts";
import { mcqQ, ms, openQ } from "../helpers.ts";

export const lesson33: Lesson = {
  id: "pyppe-u3-lesson-3-3",
  code: "3-3",
  title: "Active Citizenship and Responsibility",
  goal: "I CAN take responsibility for my actions and contribute positively to my community.",
  standards: [
    "PYP PSPE: Interactions",
    "PYP PSPE: Wellness",
    "PYP transdisciplinary theme: How We Organize Ourselves",
    "PYP transdisciplinary theme: Sharing the Planet",
  ],
  vocabulary: [
    {
      term: "Responsibility",
      definition: "Being accountable for your actions and their effects.",
    },
    {
      term: "Active citizenship",
      definition:
        "Taking part in community life and working for the common good.",
    },
    {
      term: "Community service",
      definition: "Voluntary work that helps others or improves a place.",
    },
    {
      term: "Leadership",
      definition: "Guiding or supporting a group toward a shared goal.",
    },
    { term: "Accountability", definition: "Being answerable for what you do." },
    {
      term: "Common good",
      definition: "What benefits everyone in a community.",
    },
  ],
  concepts: [
    {
      id: "pyppe-u3-personal-responsibility",
      title: "Personal responsibility",
      skill:
        "Take responsibility for choices, actions and their effects on self and others.",
      lesson: {
        sections: [
          {
            heading: "Choices have effects",
            body: "**Responsibility** means recognising that actions affect ourselves and others. Making a mess, breaking a rule or hurting someone has consequences. Responsible people admit mistakes, apologise and try to repair harm.",
          },
          {
            heading: "Accountability builds trust",
            body: "When we take responsibility, others learn they can trust us. This does not mean blaming ourselves for everything; it means owning what we can control and learning from mistakes. Responsibility grows with practice.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pyppe-u3-l33-c1-q1",
          "foundation",
          "What does personal responsibility mean?",
          [
            ["a", "Blaming others for mistakes"],
            ["b", "Being accountable for your actions"],
            ["c", "Avoiding all consequences"],
            ["d", "Only caring about yourself"],
          ],
          "b",
          [
            [
              "definition",
              "Responsibility",
              "Responsibility means being accountable for actions and effects.",
            ],
          ],
          [
            [
              "Responsibility involves owning actions and effects, not blaming or avoiding.",
              1,
              "B",
            ],
          ],
          "**(b)** Being accountable for your actions",
          ["Confusing responsibility with blame or avoidance."],
        ),
        openQ(
          "pyppe-u3-l33-c1-q2",
          "core",
          2,
          "Name two ways to show responsibility after making a mistake.",
          [
            [
              "principle",
              "Repair",
              "Responsibility includes admitting mistakes and trying to fix harm.",
            ],
          ],
          [
            ["Admit what happened honestly.", 1, "M"],
            ["Apologise and take action to repair.", 1, "A"],
          ],
          "Examples: say sorry, clean up mess, replace broken item, learn from mistake.",
          {
            commonErrors: [
              "Only apologising without action.",
              "Denial instead of admission.",
            ],
          },
        ),
        openQ(
          "pyppe-u3-l33-c1-q3",
          "challenge",
          3,
          "Explain why admitting mistakes can build trust.",
          [
            [
              "principle",
              "Trust through honesty",
              "Honesty and repair show reliability and respect for others.",
            ],
          ],
          [
            ["Admitting mistakes shows honesty and courage.", 1, "M"],
            ["Trying to repair shows care for others' feelings.", 1, "M"],
            ["Conclude that accountability strengthens relationships.", 1, "A"],
          ],
          "Admitting mistakes and repairing harm shows honesty and care, which builds trust.",
          {
            commonErrors: [
              "Thinking mistakes mean you are bad.",
              "Avoiding accountability.",
            ],
          },
        ),
        openQ(
          "pyppe-u3-l33-c1-q4",
          "challenge",
          6,
          "A student accidentally breaks a class plant.",
          [
            [
              "context",
              "Responsibility scenario",
              "The student can choose to hide or take responsibility.",
            ],
          ],
          [
            ["a", "Name two responsible actions.", 1, "M"],
            [
              "a",
              "Examples: tell teacher, offer to replace or help replant.",
              1,
              "A",
            ],
            ["b", "Explain why hiding would be worse.", 1, "M"],
            [
              "b",
              "Hiding breaks trust and prevents repair; honesty supports learning.",
              1,
              "R",
            ],
            ["c", "Suggest one lesson learned.", 1, "M"],
            [
              "c",
              "Example: check space before moving or be more careful.",
              1,
              "A",
            ],
          ],
          "(a) Tell teacher, offer to repair. (b) Hiding breaks trust. (c) Be more careful.",
          {
            parts: [
              { label: "a", prompt: "Name two responsible actions.", marks: 2 },
              { label: "b", prompt: "Explain hiding risk.", marks: 2 },
              { label: "c", prompt: "Suggest lesson.", marks: 2 },
            ],
            commonErrors: ["Blaming someone else.", "No repair attempt."],
          },
        ),
        mcqQ(
          "pyppe-u3-l33-c1-q5",
          "foundation",
          "Taking responsibility means...",
          [
            ["a", "Owning your actions and trying to fix any harm"],
            ["b", "Blaming others always"],
            ["c", "Hiding mistakes"],
            ["d", "Avoiding consequences"],
          ],
          "a",
          [
            [
              "definition",
              "Responsibility",
              "Responsibility is accountability for actions and effects.",
            ],
          ],
          [
            [
              "Responsibility involves honesty and repair, not blame or hiding.",
              1,
              "B",
            ],
          ],
          "**(a)** Owning your actions and trying to fix any harm",
          ["Confusing responsibility with blame or avoidance."],
        ),
        mcqQ(
          "pyppe-u3-l33-c1-q6",
          "core",
          "Why do responsible people admit mistakes?",
          [
            ["a", "Honesty and repair build trust and allow learning"],
            ["b", "Admitting is pointless"],
            ["c", "Mistakes should be hidden"],
            ["d", "Others will blame them anyway"],
          ],
          "a",
          [
            [
              "principle",
              "Honesty and trust",
              "Admitting mistakes shows reliability and enables repair.",
            ],
          ],
          [["Honest admission plus repair strengthens relationships.", 1, "B"]],
          "**(a)** Honesty and repair build trust and allow learning",
          ["Thinking hiding is safer."],
        ),
        mcqQ(
          "pyppe-u3-l33-c1-q7",
          "foundation",
          "Which action shows responsibility after breaking something?",
          [
            ["a", "Tell someone and offer to fix or replace it"],
            ["b", "Hide it quickly"],
            ["c", "Blame a classmate"],
            ["d", "Pretend it never happened"],
          ],
          "a",
          [
            [
              "principle",
              "Repair",
              "Responsibility includes admitting and repairing harm.",
            ],
          ],
          [["Telling and repairing shows accountability.", 1, "B"]],
          "**(a)** Tell someone and offer to fix or replace it",
          ["Choosing hiding or blame."],
        ),
        mcqQ(
          "pyppe-u3-l33-c1-q8",
          "core",
          "What is 'accountability'?",
          [
            ["a", "Being answerable for what you do"],
            ["b", "Never making mistakes"],
            ["c", "Blaming circumstances"],
            ["d", "Only caring about yourself"],
          ],
          "a",
          [
            [
              "definition",
              "Accountability",
              "Accountability means being answerable for your actions.",
            ],
          ],
          [["Accountable people own the effects of their choices.", 1, "B"]],
          "**(a)** Being answerable for what you do",
          ["Confusing accountability with perfection."],
        ),
        mcqQ(
          "pyppe-u3-l33-c1-q9",
          "challenge",
          "Why does responsibility not mean blaming yourself for everything?",
          [
            [
              "a",
              "It means owning what you can control, not everything that happens",
            ],
            ["b", "Blame is always good"],
            ["c", "You are responsible for others' actions"],
            ["d", "Responsibility is optional"],
          ],
          "a",
          [
            [
              "principle",
              "Scope of responsibility",
              "Responsibility covers your actions, not everything around you.",
            ],
          ],
          [
            [
              "You own your choices; you are not responsible for others' actions or luck.",
              1,
              "B",
            ],
          ],
          "**(a)** It means owning what you can control, not everything that happens",
          ["Confusing responsibility with self-blame or blame-shifting."],
        ),
        mcqQ(
          "pyppe-u3-l33-c1-q10",
          "core",
          "Learning from a mistake is part of responsibility because...",
          [
            ["a", "It helps you avoid repeating the same harm"],
            ["b", "Mistakes should be forgotten"],
            ["c", "Learning is optional"],
            ["d", "Only adults learn"],
          ],
          "a",
          [
            [
              "principle",
              "Learning from mistakes",
              "Reflection turns errors into better future choices.",
            ],
          ],
          [["Learning prevents repeating harm and builds skill.", 1, "B"]],
          "**(a)** It helps you avoid repeating the same harm",
          ["Thinking mistakes have no lessons."],
        ),
        mcqQ(
          "pyppe-u3-l33-c1-q11",
          "foundation",
          "Which choice shows personal responsibility?",
          [
            ["a", "Doing your part in group work honestly"],
            ["b", "Letting others do everything"],
            ["c", "Taking credit for others' work"],
            ["d", "Ignoring shared tasks"],
          ],
          "a",
          [
            [
              "principle",
              "Shared responsibility",
              "Doing your part fairly contributes to the group.",
            ],
          ],
          [["Honest contribution is a form of responsibility.", 1, "B"]],
          "**(a)** Doing your part in group work honestly",
          ["Choosing free-riding or dishonesty."],
        ),
        openQ(
          "pyppe-u3-l33-c1-q12",
          "core",
          2,
          "Name two ways to show responsibility when you make a mistake.",
          [
            [
              "principle",
              "Repair",
              "Responsibility includes admission and actions to fix harm.",
            ],
          ],
          [
            ["Admit what happened honestly.", 1, "M"],
            ["Apologise and take action to repair.", 1, "A"],
          ],
          "Example: say sorry and clean up the mess.",
          {
            commonErrors: [
              "Only apologising without action.",
              "Denying the mistake.",
            ],
          },
        ),
        openQ(
          "pyppe-u3-l33-c1-q13",
          "core",
          3,
          "Explain how taking responsibility builds trust.",
          [
            [
              "principle",
              "Trust through accountability",
              "Owning actions shows others they can rely on you.",
            ],
          ],
          [
            ["Admitting mistakes shows honesty.", 1, "M"],
            ["Repairing harm shows care for others.", 1, "M"],
            ["Conclude that accountability strengthens relationships.", 1, "A"],
          ],
          "Honesty and repair show others you are reliable, building trust.",
          {
            commonErrors: [
              "Thinking trust comes only from success.",
              "Ignoring repair actions.",
            ],
          },
        ),
        openQ(
          "pyppe-u3-l33-c1-q14",
          "challenge",
          4,
          "You forget to return a borrowed book on time and a classmate needed it.",
          [
            [
              "context",
              "Forgotten responsibility",
              "Missing a commitment affects someone else.",
            ],
            [
              "principle",
              "Responsibility and repair",
              "Owning the mistake and fixing it rebuilds trust.",
            ],
          ],
          [
            ["a", "Name two responsible actions to take.", 1, "M"],
            [
              "a",
              "Examples: apologise, return it immediately, offer to replace if lost.",
              1,
              "A",
            ],
            ["b", "Explain why a quick fix matters.", 1, "M"],
            [
              "b",
              "Fast repair limits the harm and shows you value the friendship.",
              1,
              "R",
            ],
          ],
          "(a) Apologise/return immediately. (b) Fast repair limits harm.",
          {
            parts: [
              { label: "a", prompt: "Name two actions.", marks: 2 },
              { label: "b", prompt: "Explain quick fix.", marks: 2 },
            ],
            commonErrors: ["Ignoring the impact.", "No repair action."],
          },
        ),
        openQ(
          "pyppe-u3-l33-c1-q15",
          "challenge",
          6,
          "Write a 'Responsibility Reflection' after a classroom argument you partly caused.",
          [
            [
              "skill",
              "Responsibility reflection",
              "Reflecting on your part supports honest repair.",
            ],
            [
              "context",
              "Classroom argument",
              "The reflection should cover actions, effects and next steps.",
            ],
          ],
          [
            ["a", "Name one action you are responsible for.", 1, "M"],
            ["a", "Example: I raised my voice or interrupted.", 1, "A"],
            ["b", "Name one effect on others.", 1, "M"],
            ["b", "Example: they felt unheard or upset.", 1, "R"],
            ["c", "Suggest one way to repair or prevent it next time.", 1, "M"],
            ["c", "Example: apologise and listen calmly next time.", 1, "A"],
          ],
          "(a) One action. (b) One effect. (c) Apologise/prevent next time.",
          {
            parts: [
              { label: "a", prompt: "Name one action.", marks: 2 },
              { label: "b", prompt: "Name one effect.", marks: 2 },
              { label: "c", prompt: "Suggest repair or prevention.", marks: 2 },
            ],
            commonErrors: ["Blaming only others.", "No repair suggestion."],
          },
        ),
        {
          id: "pyppe-u3-l33-c1-q16",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A student has 5 responsibilities on their list and completes 3 of them. (a) How many responsibilities remain? (b) If each task takes about 10 minutes, how many minutes did the 3 completed tasks take?",
          parts: [
            { label: "a", prompt: "Responsibilities remaining.", marks: 1 },
            {
              label: "b",
              prompt: "Minutes for the completed tasks.",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 2 },
              { label: "b", answer: 30, unit: "minutes" },
            ],
          },
          markscheme: ms(
            [
              [
                "method",
                "Subtracting and multiplying",
                "Subtract completed from total; multiply tasks by minutes.",
              ],
            ],
            [
              ["a", "5 total minus 3 done gives 2 remaining.", 1, "M"],
              ["b", "3 tasks at 10 minutes each gives 30 minutes.", 1, "M"],
            ],
            "(a) 2 remaining; (b) 30 minutes",
            ["Subtracting incorrectly or miscounting minutes."],
          ),
        },
      ],
    },
    {
      id: "pyppe-u3-community-action",
      title: "Community action",
      skill:
        "Participate in community life through service, volunteering and responsible citizenship.",
      lesson: {
        sections: [
          {
            heading: "Citizens make communities better",
            body: "**Active citizenship** means taking part in community life: helping neighbours, joining clean-ups, volunteering or speaking up for fairness. Even small actions, like picking up litter or helping someone carry bags, improve shared spaces.",
          },
          {
            heading: "Service builds empathy",
            body: "Community service helps people understand needs beyond their own. It can be formal, such as volunteering, or informal, such as helping at home or school. Service teaches responsibility and connects people to the common good.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pyppe-u3-l33-c2-q1",
          "foundation",
          "Which is an example of active citizenship?",
          [
            ["a", "Ignoring community problems"],
            ["b", "Joining a neighbourhood clean-up"],
            ["c", "Only caring about yourself"],
            ["d", "Breaking rules"],
          ],
          "b",
          [
            [
              "definition",
              "Active citizenship",
              "Active citizenship means taking part in actions that benefit the community.",
            ],
          ],
          [
            [
              "Joining a clean-up helps the shared environment; ignoring or breaking rules does not.",
              1,
              "B",
            ],
          ],
          "**(b)** Joining a neighbourhood clean-up",
          ["Confusing citizenship with self-interest."],
        ),
        openQ(
          "pyppe-u3-l33-c2-q2",
          "core",
          2,
          "Name two ways young people can contribute to their community.",
          [
            [
              "principle",
              "Community contribution",
              "Young people can help through service, ideas and responsible action.",
            ],
          ],
          [
            [
              "Name one practical action such as volunteering or helping a neighbour.",
              1,
              "M",
            ],
            [
              "Name an idea action such as suggesting improvements or raising awareness.",
              1,
              "A",
            ],
          ],
          "Examples: volunteer, help clean, donate items, suggest projects, help younger students.",
          {
            commonErrors: [
              "Only adult actions.",
              "Actions that harm community.",
            ],
          },
        ),
        openQ(
          "pyppe-u3-l33-c2-q3",
          "challenge",
          3,
          "Explain how community service can build empathy.",
          [
            [
              "principle",
              "Service and empathy",
              "Helping others exposes students to different needs and perspectives.",
            ],
          ],
          [
            ["Service shows real needs people may not see daily.", 1, "M"],
            [
              "Working with others builds understanding and connection.",
              1,
              "M",
            ],
            [
              "Conclude that service develops compassion and responsibility.",
              1,
              "A",
            ],
          ],
          "Service exposes students to others' needs, building empathy and a sense of shared responsibility.",
          {
            commonErrors: [
              "Service only for resume.",
              "Ignoring emotional learning.",
            ],
          },
        ),
        openQ(
          "pyppe-u3-l33-c2-q4",
          "challenge",
          6,
          "The class wants to improve a local park.",
          [
            [
              "context",
              "Community project",
              "The project should involve planning, action and evaluation.",
            ],
          ],
          [
            ["a", "Name two ways students could contribute.", 1, "M"],
            [
              "a",
              "Examples: clean litter, plant flowers, make signs, organise event.",
              1,
              "A",
            ],
            ["b", "Explain why involving the community matters.", 1, "M"],
            [
              "b",
              "Community input ensures the project meets real needs and builds ownership.",
              1,
              "R",
            ],
            ["c", "Suggest one way to evaluate success.", 1, "M"],
            [
              "c",
              "Example: count litter removed or gather feedback from park users.",
              1,
              "A",
            ],
          ],
          "(a) Clean/plant. (b) Community input meets needs. (c) Count litter/feedback.",
          {
            parts: [
              { label: "a", prompt: "Name two contributions.", marks: 2 },
              {
                label: "b",
                prompt: "Explain community involvement.",
                marks: 2,
              },
              { label: "c", prompt: "Suggest evaluation.", marks: 2 },
            ],
            commonErrors: ["Students decide alone.", "No evaluation."],
          },
        ),
        mcqQ(
          "pyppe-u3-l33-c2-q5",
          "foundation",
          "Active citizenship means...",
          [
            ["a", "Taking part in community life for the common good"],
            ["b", "Only voting as adults"],
            ["c", "Ignoring community issues"],
            ["d", "Only helping yourself"],
          ],
          "a",
          [
            [
              "definition",
              "Active citizenship",
              "It means participating in actions that benefit the community.",
            ],
          ],
          [
            [
              "Citizenship includes young people helping their community.",
              1,
              "B",
            ],
          ],
          "**(a)** Taking part in community life for the common good",
          ["Thinking citizenship is only for adults."],
        ),
        mcqQ(
          "pyppe-u3-l33-c2-q6",
          "core",
          "Which is an example of informal community service?",
          [
            ["a", "Helping a neighbour carry bags or picking up litter"],
            ["b", "Only formal volunteering"],
            ["c", "Ignoring litter"],
            ["d", "Only paid work"],
          ],
          "a",
          [
            [
              "definition",
              "Community service",
              "Service can be formal or informal help for others.",
            ],
          ],
          [["Small everyday helps count as community service.", 1, "B"]],
          "**(a)** Helping a neighbour carry bags or picking up litter",
          ["Thinking service must be formal."],
        ),
        mcqQ(
          "pyppe-u3-l33-c2-q7",
          "foundation",
          "The 'common good' means...",
          [
            ["a", "What benefits everyone in a community"],
            ["b", "Only what benefits you"],
            ["c", "Only rules for adults"],
            ["d", "Nothing shared"],
          ],
          "a",
          [
            [
              "definition",
              "Common good",
              "The common good benefits the whole community.",
            ],
          ],
          [
            [
              "Common good actions help everyone, not just individuals.",
              1,
              "B",
            ],
          ],
          "**(a)** What benefits everyone in a community",
          ["Confusing common good with self-interest."],
        ),
        mcqQ(
          "pyppe-u3-l33-c2-q8",
          "core",
          "Why does community service build empathy?",
          [
            ["a", "It exposes you to others' needs and different perspectives"],
            ["b", "It has no effect on feelings"],
            ["c", "It only helps physically"],
            ["d", "Empathy is unrelated to service"],
          ],
          "a",
          [
            [
              "principle",
              "Service and empathy",
              "Helping others builds understanding of different needs.",
            ],
          ],
          [
            [
              "Service connects you to others' realities, building compassion.",
              1,
              "B",
            ],
          ],
          "**(a)** It exposes you to others' needs and different perspectives",
          ["Thinking service is only physical work."],
        ),
        mcqQ(
          "pyppe-u3-l33-c2-q9",
          "challenge",
          "Why should community projects involve the community, not just students?",
          [
            ["a", "Community input ensures the project meets real needs"],
            ["b", "Students should decide alone"],
            ["c", "Community input is useless"],
            ["d", "Only adults matter"],
          ],
          "a",
          [
            [
              "principle",
              "Community involvement",
              "Involving the community builds ownership and relevance.",
            ],
          ],
          [
            [
              "Community input makes projects more useful and accepted.",
              1,
              "B",
            ],
          ],
          "**(a)** Community input ensures the project meets real needs",
          ["Deciding without community input."],
        ),
        mcqQ(
          "pyppe-u3-l33-c2-q10",
          "core",
          "Which is a way to evaluate if a community project worked?",
          [
            ["a", "Count litter removed or gather feedback from users"],
            ["b", "Guess it worked"],
            ["c", "Ignore results"],
            ["d", "Only check the photos"],
          ],
          "a",
          [
            [
              "method",
              "Project evaluation",
              "Measuring results shows whether goals were met.",
            ],
          ],
          [["Measurable results or feedback show real impact.", 1, "B"]],
          "**(a)** Count litter removed or gather feedback from users",
          ["Skipping evaluation entirely."],
        ),
        openQ(
          "pyppe-u3-l33-c2-q11",
          "core",
          2,
          "Name two ways young people can contribute to their community.",
          [
            [
              "principle",
              "Community contribution",
              "Young people can help through service and ideas.",
            ],
          ],
          [
            [
              "Name one practical action such as volunteering or helping a neighbour.",
              1,
              "M",
            ],
            ["Name an idea action such as suggesting improvements.", 1, "A"],
          ],
          "Example: join a clean-up; suggest a new school garden.",
          {
            commonErrors: [
              "Only adult actions.",
              "Actions that harm community.",
            ],
          },
        ),
        openQ(
          "pyppe-u3-l33-c2-q12",
          "core",
          3,
          "Explain how community service connects to the 'common good'.",
          [
            [
              "principle",
              "Service and common good",
              "Service actions benefit shared spaces and people.",
            ],
          ],
          [
            ["Service improves shared spaces like parks or schools.", 1, "M"],
            ["It helps neighbours and weaker members of community.", 1, "M"],
            ["Conclude that service serves everyone's benefit.", 1, "A"],
          ],
          "Service actions improve shared spaces and help others, serving the common good.",
          {
            commonErrors: [
              "Service only for self.",
              "No link to community benefit.",
            ],
          },
        ),
        openQ(
          "pyppe-u3-l33-c2-q13",
          "challenge",
          4,
          "The school garden is full of weeds and nobody uses it.",
          [
            [
              "context",
              "Neglected community space",
              "A shared space needs care and ideas to be useful.",
            ],
            [
              "principle",
              "Community action",
              "Small group efforts can revive shared spaces.",
            ],
          ],
          [
            ["a", "Name two ways students could help revive it.", 1, "M"],
            [
              "a",
              "Examples: weed and plant, create a sign inviting use, hold a planting day.",
              1,
              "A",
            ],
            ["b", "Explain why this benefits the whole school.", 1, "M"],
            ["b", "A nicer garden benefits everyone and builds pride.", 1, "R"],
          ],
          "(a) Weed/plant/sign. (b) Benefits everyone/pride.",
          {
            parts: [
              { label: "a", prompt: "Name two ways.", marks: 2 },
              { label: "b", prompt: "Explain benefit.", marks: 2 },
            ],
            commonErrors: ["No concrete action.", "No community benefit."],
          },
        ),
        openQ(
          "pyppe-u3-l33-c2-q14",
          "challenge",
          6,
          "The class wants to run a food drive for a local shelter.",
          [
            [
              "skill",
              "Community project planning",
              "A good project plans collection, sorting, delivery and reflection.",
            ],
            [
              "context",
              "Food drive",
              "The project should be safe, organised and meaningful.",
            ],
          ],
          [
            ["a", "Name two ways students could contribute.", 1, "M"],
            [
              "a",
              "Examples: collect donations, sort items, make posters.",
              1,
              "A",
            ],
            ["b", "Explain how the drive helps the community.", 1, "M"],
            ["b", "It provides food for people who need it.", 1, "R"],
            ["c", "Suggest one way to reflect on the experience.", 1, "M"],
            [
              "c",
              "Example: discuss what was learned or write thank-you notes.",
              1,
              "A",
            ],
          ],
          "(a) Collect/sort/posters. (b) Provides food for those in need. (c) Reflect/thank-you.",
          {
            parts: [
              { label: "a", prompt: "Name two contributions.", marks: 2 },
              { label: "b", prompt: "Explain community benefit.", marks: 2 },
              { label: "c", prompt: "Suggest reflection.", marks: 2 },
            ],
            commonErrors: ["No collection plan.", "No reflection."],
          },
        ),
        {
          id: "pyppe-u3-l33-c2-q15",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A class collects 24 cans for a food drive. They deliver 10 cans on Monday and 8 cans on Tuesday. (a) How many cans are delivered so far? (b) How many cans remain to be delivered?",
          parts: [
            { label: "a", prompt: "Cans delivered so far.", marks: 1 },
            { label: "b", prompt: "Cans remaining.", marks: 1 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 18 },
              { label: "b", answer: 6 },
            ],
          },
          markscheme: ms(
            [
              [
                "method",
                "Adding and subtracting",
                "Add delivered cans; subtract from total collected.",
              ],
            ],
            [
              ["a", "10 plus 8 cans gives 18 delivered.", 1, "M"],
              [
                "b",
                "24 collected minus 18 delivered gives 6 remaining.",
                1,
                "M",
              ],
            ],
            "(a) 18 cans; (b) 6 cans",
            ["Adding instead of subtracting for part b."],
          ),
        },
        {
          id: "pyppe-u3-l33-c2-q16",
          difficulty: "core",
          totalMarks: 2,
          stem: "A community clean-up has 5 stations. Each station is staffed by 4 students for 2 hours. (a) How many students are involved in total? (b) How many student-hours of work are contributed?",
          parts: [
            { label: "a", prompt: "Total students involved.", marks: 1 },
            { label: "b", prompt: "Total student-hours.", marks: 1 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 20 },
              { label: "b", answer: 40, unit: "student-hours" },
            ],
          },
          markscheme: ms(
            [
              [
                "method",
                "Multiplying",
                "Multiply stations by students per station; multiply students by hours.",
              ],
            ],
            [
              [
                "a",
                "5 stations with 4 students each gives 20 students.",
                1,
                "M",
              ],
              [
                "b",
                "20 students working 2 hours each gives 40 student-hours.",
                1,
                "M",
              ],
            ],
            "(a) 20 students; (b) 40 student-hours",
            ["Multiplying by the wrong numbers."],
          ),
        },
      ],
    },
  ],
};
