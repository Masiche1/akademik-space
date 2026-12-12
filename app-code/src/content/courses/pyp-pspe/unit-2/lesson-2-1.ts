import type { Lesson } from "../../../types.ts";
import { mcqQ, ms, openQ } from "../helpers.ts";

export const lesson21: Lesson = {
  id: "pyppe-u2-lesson-2-1",
  code: "2-1",
  title: "Healthy Habits and Nutrition",
  goal: "I CAN describe healthy daily habits and make balanced food choices for body and mind.",
  standards: [
    "PYP PSPE: Wellness",
    "PYP PSPE: Movement",
    "PYP transdisciplinary theme: How the World Works",
  ],
  vocabulary: [
    {
      term: "Nutrition",
      definition:
        "The food and nutrients the body needs to grow and stay healthy.",
    },
    {
      term: "Balanced diet",
      definition: "Eating a variety of foods in reasonable amounts.",
    },
    {
      term: "Hygiene",
      definition: "Practices that keep the body clean and prevent illness.",
    },
    {
      term: "Sleep",
      definition: "Rest that helps the body and brain recover.",
    },
    {
      term: "Nutrient",
      definition: "A substance in food that helps the body function.",
    },
    { term: "Portion", definition: "The amount of food eaten at one time." },
  ],
  concepts: [
    {
      id: "pyppe-u2-daily-habits",
      title: "Daily healthy habits",
      skill:
        "Explain how sleep, hygiene and routines support physical and mental health.",
      lesson: {
        sections: [
          {
            heading: "Habits protect health",
            body: "Healthy habits include enough sleep, handwashing, dental care, exercise and regular meals. These habits prevent illness, improve energy and support learning. Habits become easier when they are part of a routine.",
          },
          {
            heading: "Sleep is essential",
            body: "Sleep helps the brain store memories, the body repair itself and emotions stay balanced. Too little sleep can make it hard to concentrate or manage feelings. Age-appropriate sleep is a foundation of wellbeing.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pyppe-u2-l21-c1-q1",
          "foundation",
          "Which habit best supports health?",
          [
            ["a", "Skipping sleep for games"],
            ["b", "Washing hands before eating"],
            ["c", "Never brushing teeth"],
            ["d", "Eating only sweets"],
          ],
          "b",
          [
            [
              "principle",
              "Healthy habits",
              "Hygiene and sleep prevent illness and support energy.",
            ],
          ],
          [
            [
              "Handwashing prevents germs; skipping sleep or poor hygiene harms health.",
              1,
              "B",
            ],
          ],
          "**(b)** Washing hands before eating",
          ["Choosing habits that increase illness risk."],
        ),
        openQ(
          "pyppe-u2-l21-c1-q2",
          "core",
          2,
          "Name two daily habits that support health and explain why.",
          [
            [
              "principle",
              "Daily habits",
              "Sleep, hygiene and exercise protect body and mind.",
            ],
          ],
          [
            ["Name one habit such as handwashing or sleep.", 1, "M"],
            ["Explain its benefit.", 1, "A"],
          ],
          "Example: handwashing prevents germs; sleep helps memory and mood.",
          {
            commonErrors: ["Habits without reasons.", "Only naming one habit."],
          },
        ),
        openQ(
          "pyppe-u2-l21-c1-q3",
          "challenge",
          3,
          "Explain why sleep affects learning and emotions.",
          [
            [
              "principle",
              "Sleep function",
              "Sleep restores brain and body and supports regulation.",
            ],
          ],
          [
            ["Sleep helps memory and concentration.", 1, "M"],
            ["It also supports emotional balance and reduces stress.", 1, "M"],
            ["Conclude that sleep is essential for wellbeing.", 1, "A"],
          ],
          "Sleep supports memory, focus and emotional regulation, so it is essential for learning and wellbeing.",
          {
            commonErrors: [
              "Thinking sleep is optional.",
              "Ignoring emotional effects.",
            ],
          },
        ),
        openQ(
          "pyppe-u2-l21-c1-q4",
          "challenge",
          6,
          "Design a morning routine that supports health.",
          [
            [
              "skill",
              "Routine design",
              "A healthy routine balances hygiene, nutrition and energy.",
            ],
            [
              "context",
              "Morning routine",
              "The routine should be realistic for a student.",
            ],
          ],
          [
            ["a", "Name two morning habits.", 1, "M"],
            [
              "a",
              "Examples: wash face, eat breakfast, pack bag, exercise.",
              1,
              "A",
            ],
            ["b", "Explain how each habit supports the day.", 1, "M"],
            [
              "b",
              "Hygiene prevents illness; breakfast fuels learning.",
              1,
              "R",
            ],
            [
              "c",
              "Suggest one way to make the routine easier to follow.",
              1,
              "M",
            ],
            [
              "c",
              "Example: prepare clothes the night before or use a checklist.",
              1,
              "A",
            ],
          ],
          "(a) Wash face/eat breakfast. (b) Hygiene prevents illness; breakfast fuels. (c) Prepare night before.",
          {
            parts: [
              { label: "a", prompt: "Name two habits.", marks: 2 },
              { label: "b", prompt: "Explain benefits.", marks: 2 },
              { label: "c", prompt: "Suggest simplification.", marks: 2 },
            ],
            commonErrors: [
              "Too many unrealistic steps.",
              "No health reasoning.",
            ],
          },
        ),
        mcqQ(
          "pyppe-u2-l21-c1-q5",
          "foundation",
          "Which daily habit best prevents illness?",
          [
            ["a", "Washing hands before eating"],
            ["b", "Sharing unwashed utensils"],
            ["c", "Skipping dental care"],
            ["d", "Eating with dirty hands"],
          ],
          "a",
          [
            [
              "principle",
              "Hygiene",
              "Handwashing and cleanliness prevent germs and illness.",
            ],
          ],
          [
            [
              "Handwashing removes germs before food touches the mouth.",
              1,
              "B",
            ],
          ],
          "**(a)** Washing hands before eating",
          ["Choosing habits that spread germs."],
        ),
        mcqQ(
          "pyppe-u2-l21-c1-q6",
          "core",
          "Why do healthy habits become easier in a routine?",
          [
            ["a", "Regular timing reduces the need to decide each time"],
            ["b", "Routines remove all effort"],
            ["c", "Habits only work once"],
            ["d", "Routines are only for adults"],
          ],
          "a",
          [
            [
              "principle",
              "Routine and habit",
              "Routines make healthy habits automatic and easier to follow.",
            ],
          ],
          [
            [
              "Regular timing builds automatic habits with less effort.",
              1,
              "B",
            ],
          ],
          "**(a)** Regular timing reduces the need to decide each time",
          ["Thinking routines demand more effort."],
        ),
        mcqQ(
          "pyppe-u2-l21-c1-q7",
          "foundation",
          "Too little sleep can make it hard to...",
          [
            ["a", "Concentrate and manage feelings"],
            ["b", "Eat breakfast"],
            ["c", "Brush teeth"],
            ["d", "Walk to school"],
          ],
          "a",
          [
            [
              "principle",
              "Sleep effects",
              "Insufficient sleep affects focus and emotional regulation.",
            ],
          ],
          [["Sleep supports concentration and emotional balance.", 1, "B"]],
          "**(a)** Concentrate and manage feelings",
          ["Underestimating sleep's role in daily function."],
        ),
        mcqQ(
          "pyppe-u2-l21-c1-q8",
          "core",
          "Which is a good dental care habit?",
          [
            ["a", "Brushing teeth twice a day"],
            ["b", "Eating sweets all day"],
            ["c", "Never rinsing"],
            ["d", "Sharing a toothbrush"],
          ],
          "a",
          [
            [
              "definition",
              "Hygiene",
              "Dental care keeps teeth healthy and prevents decay.",
            ],
          ],
          [
            [
              "Regular brushing protects teeth; sweets and sharing brushes harm them.",
              1,
              "B",
            ],
          ],
          "**(a)** Brushing teeth twice a day",
          ["Choosing habits that harm dental health."],
        ),
        mcqQ(
          "pyppe-u2-l21-c1-q9",
          "challenge",
          "Why is breakfast important for a school day?",
          [
            ["a", "It fuels energy for learning and concentration"],
            ["b", "It replaces all other meals"],
            ["c", "It is only for athletes"],
            ["d", "It has no effect on the body"],
          ],
          "a",
          [
            [
              "principle",
              "Nutrition and energy",
              "Morning food provides energy for learning.",
            ],
          ],
          [["Breakfast fuels the body and brain for the day ahead.", 1, "B"]],
          "**(a)** It fuels energy for learning and concentration",
          ["Thinking breakfast is optional or unimportant."],
        ),
        mcqQ(
          "pyppe-u2-l21-c1-q10",
          "core",
          "What is a realistic way to build a healthy habit?",
          [
            ["a", "Start small and repeat it at the same time daily"],
            ["b", "Change everything overnight"],
            ["c", "Only do it when you feel like it"],
            ["d", "Wait until you are an adult"],
          ],
          "a",
          [
            [
              "method",
              "Habit building",
              "Small, consistent, timed actions build lasting habits.",
            ],
          ],
          [["Small daily repetition at a set time is sustainable.", 1, "B"]],
          "**(a)** Start small and repeat it at the same time daily",
          ["Choosing unsustainable approaches."],
        ),
        mcqQ(
          "pyppe-u2-l21-c1-q11",
          "foundation",
          "Regular exercise helps the body by...",
          [
            ["a", "Strengthening muscles and supporting heart health"],
            ["b", "Replacing sleep"],
            ["c", "Removing the need for food"],
            ["d", "Only helping athletes"],
          ],
          "a",
          [
            [
              "principle",
              "Exercise benefits",
              "Movement strengthens the body and supports health.",
            ],
          ],
          [
            [
              "Activity builds strength and supports heart and overall health.",
              1,
              "B",
            ],
          ],
          "**(a)** Strengthening muscles and supporting heart health",
          ["Thinking exercise is only for athletes."],
        ),
        openQ(
          "pyppe-u2-l21-c1-q12",
          "core",
          2,
          "Name one hygiene habit and one sleep habit, and explain the benefit of each.",
          [
            [
              "definition",
              "Hygiene and sleep",
              "Cleanliness and rest prevent illness and support energy.",
            ],
          ],
          [
            [
              "Name a hygiene habit such as handwashing and a sleep habit such as a bedtime routine.",
              1,
              "M",
            ],
            [
              "Explain benefits: prevents germs; restores body and brain.",
              1,
              "A",
            ],
          ],
          "Example: handwashing prevents illness; regular bedtime improves focus.",
          { commonErrors: ["Habits without benefits.", "Only one category."] },
        ),
        openQ(
          "pyppe-u2-l21-c1-q13",
          "core",
          3,
          "Explain why healthy habits are easier to keep when they are part of a routine.",
          [
            [
              "principle",
              "Routine support",
              "Routines reduce decisions and make habits automatic.",
            ],
          ],
          [
            ["Routines link habits to regular times or cues.", 1, "M"],
            ["Automatic habits need less willpower each day.", 1, "M"],
            ["Conclude that routine supports long-term health.", 1, "A"],
          ],
          "Routines make healthy habits automatic, reducing effort and supporting consistency.",
          {
            commonErrors: [
              "Thinking habits need constant effort.",
              "No link to routine.",
            ],
          },
        ),
        openQ(
          "pyppe-u2-l21-c1-q14",
          "challenge",
          4,
          "A student often forgets to pack their bag and arrives late.",
          [
            [
              "context",
              "Morning routine gap",
              "Forgetting steps suggests the routine needs structure.",
            ],
            [
              "method",
              "Routine design",
              "Checklists and preparation reduce forgotten steps.",
            ],
          ],
          [
            ["a", "Name two routine adjustments that could help.", 1, "M"],
            [
              "a",
              "Examples: checklist, packing the night before, set alarm.",
              1,
              "A",
            ],
            ["b", "Explain why each adjustment helps.", 1, "M"],
            [
              "b",
              "Lists and prior preparation reduce forgetting and rushing.",
              1,
              "R",
            ],
          ],
          "(a) Checklist/night packing. (b) Reduces forgetting and rushing.",
          {
            parts: [
              { label: "a", prompt: "Name two adjustments.", marks: 2 },
              { label: "b", prompt: "Explain benefits.", marks: 2 },
            ],
            commonErrors: [
              "No practical adjustment.",
              "Adjustments unrelated to lateness.",
            ],
          },
        ),
        openQ(
          "pyppe-u2-l21-c1-q15",
          "challenge",
          6,
          "Design an evening routine that supports next-day health.",
          [
            [
              "skill",
              "Routine design",
              "Evening routines prepare the body and mind for rest and the next day.",
            ],
            [
              "context",
              "Evening routine",
              "The routine should be realistic for a student.",
            ],
          ],
          [
            ["a", "Name two evening habits.", 1, "M"],
            [
              "a",
              "Examples: pack bag, set out clothes, brush teeth, read.",
              1,
              "A",
            ],
            ["b", "Explain how each supports the next day.", 1, "M"],
            [
              "b",
              "Packing saves morning time; reading calms before sleep.",
              1,
              "R",
            ],
            ["c", "Suggest one way to protect sleep time.", 1, "M"],
            [
              "c",
              "Example: screen-free hour before bed or fixed bedtime.",
              1,
              "A",
            ],
          ],
          "(a) Pack bag/read. (b) Saves time/calms mind. (c) Screen-free hour or fixed bedtime.",
          {
            parts: [
              { label: "a", prompt: "Name two habits.", marks: 2 },
              { label: "b", prompt: "Explain benefits.", marks: 2 },
              { label: "c", prompt: "Suggest sleep protection.", marks: 2 },
            ],
            commonErrors: ["Habits unrelated to rest.", "No sleep protection."],
          },
        ),
        {
          id: "pyppe-u2-l21-c1-q16",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A student's bedtime routine has 4 steps: wash face, brush teeth, read, lights out. Tonight they do 2 of the steps before bed. (a) How many steps remain undone? (b) If the routine takes 20 minutes total and each step takes 5 minutes, how many minutes did the 2 steps take?",
          parts: [
            { label: "a", prompt: "Steps remaining undone.", marks: 1 },
            { label: "b", prompt: "Minutes taken by the 2 steps.", marks: 1 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 2 },
              { label: "b", answer: 10, unit: "minutes" },
            ],
          },
          markscheme: ms(
            [
              [
                "method",
                "Subtraction and multiplication",
                "Subtract done steps; multiply steps by minutes each.",
              ],
            ],
            [
              ["a", "4 total steps minus 2 done gives 2 remaining.", 1, "M"],
              ["b", "2 steps at 5 minutes each gives 10 minutes.", 1, "M"],
            ],
            "(a) 2 steps; (b) 10 minutes",
            ["Subtracting the wrong numbers or miscounting minutes."],
          ),
        },
      ],
    },
    {
      id: "pyppe-u2-nutrition",
      title: "Nutrition and food choices",
      skill:
        "Describe nutrients and make balanced food choices for energy, growth and health.",
      lesson: {
        sections: [
          {
            heading: "Food fuels the body",
            body: "Food provides **nutrients** such as carbohydrates, proteins, fats, vitamins and minerals. Different foods support different needs: fruits and vegetables provide vitamins, grains provide energy, proteins help growth and dairy supports bones.",
          },
          {
            heading: "Balance and variety",
            body: "A **balanced diet** includes a variety of foods in sensible portions. Too much sugar or processed food can reduce energy and health, while too little food can weaken growth. Water is also essential for the body.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pyppe-u2-l21-c2-q1",
          "foundation",
          "Which food group helps build and repair the body?",
          [
            ["a", "Protein foods such as beans or meat"],
            ["b", "Only sweets"],
            ["c", "Only soda"],
            ["d", "Only chips"],
          ],
          "a",
          [
            [
              "definition",
              "Nutrients",
              "Proteins help build and repair body tissues.",
            ],
          ],
          [
            [
              "Protein foods support growth and repair; sweets and soda do not.",
              1,
              "B",
            ],
          ],
          "**(a)** Protein foods such as beans or meat",
          ["Choosing foods without nutritional purpose."],
        ),
        openQ(
          "pyppe-u2-l21-c2-q2",
          "core",
          2,
          "Name two food groups and one benefit of each.",
          [
            [
              "principle",
              "Food groups",
              "Different foods provide different nutrients and benefits.",
            ],
          ],
          [
            ["Name one group such as fruits/vegetables and benefit.", 1, "M"],
            [
              "Name a second group such as grains or dairy and benefit.",
              1,
              "A",
            ],
          ],
          "Example: fruits/vegetables provide vitamins; grains provide energy.",
          {
            commonErrors: ["Naming foods without benefits.", "Only one group."],
          },
        ),
        openQ(
          "pyppe-u2-l21-c2-q3",
          "challenge",
          3,
          "Explain why variety in food choices matters.",
          [
            [
              "principle",
              "Dietary variety",
              "Different foods provide different nutrients needed for health.",
            ],
          ],
          [
            ["No single food provides all nutrients.", 1, "M"],
            ["Variety supports growth, energy and immunity.", 1, "M"],
            ["Conclude that balanced variety prevents deficiencies.", 1, "A"],
          ],
          "Variety ensures the body gets different nutrients, supporting growth, energy and health.",
          {
            commonErrors: [
              "Thinking one food is enough.",
              "Ignoring nutrient diversity.",
            ],
          },
        ),
        openQ(
          "pyppe-u2-l21-c2-q4",
          "challenge",
          6,
          "Plan a balanced lunch for a school day.",
          [
            [
              "skill",
              "Meal planning",
              "A balanced lunch includes variety, nutrients and reasonable portions.",
            ],
            [
              "context",
              "School lunch",
              "The plan should be realistic and appealing.",
            ],
          ],
          [
            ["a", "Name three food items.", 1, "M"],
            ["a", "Examples: wholegrain bread, chicken, apple, salad.", 1, "A"],
            ["b", "Explain the role of each item.", 1, "M"],
            [
              "b",
              "Bread gives energy; chicken protein; apple vitamins.",
              1,
              "R",
            ],
            ["c", "Suggest one way to reduce sugar or processed food.", 1, "M"],
            [
              "c",
              "Example: choose water instead of juice or fruit instead of dessert.",
              1,
              "A",
            ],
          ],
          "(a) Bread/chicken/apple. (b) Energy/protein/vitamins. (c) Water or fruit instead of sweets.",
          {
            parts: [
              { label: "a", prompt: "Name three items.", marks: 2 },
              { label: "b", prompt: "Explain roles.", marks: 2 },
              { label: "c", prompt: "Suggest healthier swap.", marks: 2 },
            ],
            commonErrors: ["Only one food type.", "No nutrient roles."],
          },
        ),
        mcqQ(
          "pyppe-u2-l21-c2-q5",
          "foundation",
          "Which nutrient helps build and repair the body?",
          [
            ["a", "Protein"],
            ["b", "Only sugar"],
            ["c", "Only salt"],
            ["d", "Only water"],
          ],
          "a",
          [
            [
              "definition",
              "Nutrients",
              "Proteins help build and repair body tissues.",
            ],
          ],
          [
            [
              "Protein supports growth and repair; sugar and salt do not build tissue.",
              1,
              "B",
            ],
          ],
          "**(a)** Protein",
          ["Choosing nutrients without building function."],
        ),
        mcqQ(
          "pyppe-u2-l21-c2-q6",
          "core",
          "Why is water important for the body?",
          [
            ["a", "It is essential for body functions and hydration"],
            ["b", "It replaces all food"],
            ["c", "It has no function"],
            ["d", "Only adults need it"],
          ],
          "a",
          [
            [
              "definition",
              "Water",
              "Water is essential for the body alongside food.",
            ],
          ],
          [
            [
              "Water supports many body functions and prevents dehydration.",
              1,
              "B",
            ],
          ],
          "**(a)** It is essential for body functions and hydration",
          ["Underestimating water's role."],
        ),
        mcqQ(
          "pyppe-u2-l21-c2-q7",
          "foundation",
          "Fruits and vegetables mainly provide...",
          [
            ["a", "Vitamins and minerals"],
            ["b", "Only sugar"],
            ["c", "Only fat"],
            ["d", "Nothing useful"],
          ],
          "a",
          [
            [
              "definition",
              "Food groups",
              "Fruits and vegetables provide vitamins and minerals.",
            ],
          ],
          [["They supply vitamins and minerals needed for health.", 1, "B"]],
          "**(a)** Vitamins and minerals",
          ["Misidentifying nutrient sources."],
        ),
        mcqQ(
          "pyppe-u2-l21-c2-q8",
          "core",
          "What does a 'balanced diet' mean?",
          [
            ["a", "Eating a variety of foods in reasonable amounts"],
            ["b", "Eating only one food type"],
            ["c", "Eating as much as possible"],
            ["d", "Avoiding all food"],
          ],
          "a",
          [
            [
              "definition",
              "Balanced diet",
              "A balanced diet includes variety in sensible portions.",
            ],
          ],
          [["Balance means variety and reasonable portions.", 1, "B"]],
          "**(a)** Eating a variety of foods in reasonable amounts",
          ["Confusing balance with excess or restriction."],
        ),
        mcqQ(
          "pyppe-u2-l21-c2-q9",
          "challenge",
          "Why can eating too much sugar or processed food be harmful?",
          [
            [
              "a",
              "It can reduce energy and health when it crowds out nutritious foods",
            ],
            ["b", "It always improves health"],
            ["c", "It has no effect"],
            ["d", "It only affects adults"],
          ],
          "a",
          [
            [
              "principle",
              "Diet quality",
              "Too much sugar or processed food can crowd out nutrients.",
            ],
          ],
          [
            [
              "Excess processed food reduces nutrient intake and can lower energy.",
              1,
              "B",
            ],
          ],
          "**(a)** It can reduce energy and health when it crowds out nutritious foods",
          ["Thinking treats have no consequences."],
        ),
        mcqQ(
          "pyppe-u2-l21-c2-q10",
          "core",
          "Which is a healthy swap for a sugary drink?",
          [
            ["a", "Water or milk"],
            ["b", "Another soda"],
            ["c", "Energy drink"],
            ["d", "Sweetened juice only"],
          ],
          "a",
          [
            [
              "technique",
              "Healthy swaps",
              "Choosing water or milk reduces sugar intake.",
            ],
          ],
          [["Water and milk hydrate without added sugar.", 1, "B"]],
          "**(a)** Water or milk",
          ["Swapping one sugary drink for another."],
        ),
        openQ(
          "pyppe-u2-l21-c2-q11",
          "core",
          2,
          "Name one vitamin-rich food and one energy food, and say what each does.",
          [
            [
              "definition",
              "Food roles",
              "Different foods provide different nutrients for different jobs.",
            ],
          ],
          [
            [
              "Name a vitamin food such as fruit and an energy food such as grains.",
              1,
              "M",
            ],
            ["Explain: vitamins support immunity; grains give energy.", 1, "A"],
          ],
          "Example: apple provides vitamins; rice gives energy.",
          { commonErrors: ["Foods without roles.", "Only one category."] },
        ),
        openQ(
          "pyppe-u2-l21-c2-q12",
          "core",
          3,
          "Explain why portion size matters in a balanced diet.",
          [
            [
              "principle",
              "Portions",
              "Reasonable portions prevent overeating and support energy balance.",
            ],
          ],
          [
            ["Too much food can lead to low energy or weight gain.", 1, "M"],
            ["Too little can weaken growth and focus.", 1, "M"],
            ["Conclude that sensible portions support health.", 1, "A"],
          ],
          "Reasonable portions prevent overeating and support steady energy and growth.",
          {
            commonErrors: [
              "Thinking more is always better.",
              "Ignoring portion control.",
            ],
          },
        ),
        openQ(
          "pyppe-u2-l21-c2-q13",
          "challenge",
          4,
          "A student eats only sandwiches and chips every day and often feels tired.",
          [
            [
              "context",
              "Limited diet",
              "Eating the same limited foods misses nutrients and energy variety.",
            ],
            [
              "principle",
              "Dietary variety",
              "Different foods provide different nutrients needed for energy.",
            ],
          ],
          [
            ["a", "Name two missing food types in this diet.", 1, "M"],
            ["a", "Examples: fruits/vegetables and protein or dairy.", 1, "A"],
            ["b", "Suggest one change to improve energy.", 1, "M"],
            [
              "b",
              "Example: add fruit, vegetables or a protein item to meals.",
              1,
              "R",
            ],
          ],
          "(a) Missing fruits/veg or protein. (b) Add fruit, veg or protein.",
          {
            parts: [
              { label: "a", prompt: "Name two missing types.", marks: 2 },
              { label: "b", prompt: "Suggest one change.", marks: 2 },
            ],
            commonErrors: [
              "Not identifying missing groups.",
              "Change unrelated to tiredness.",
            ],
          },
        ),
        openQ(
          "pyppe-u2-l21-c2-q14",
          "challenge",
          6,
          "Design a balanced breakfast menu.",
          [
            [
              "skill",
              "Meal planning",
              "A balanced breakfast includes variety, nutrients and reasonable portions.",
            ],
            [
              "context",
              "Breakfast menu",
              "The menu should be realistic and appealing.",
            ],
          ],
          [
            ["a", "Name three breakfast items.", 1, "M"],
            ["a", "Examples: wholegrain toast, eggs, banana, milk.", 1, "A"],
            ["b", "Explain the role of each item.", 1, "M"],
            [
              "b",
              "Toast gives energy; eggs protein; banana vitamins; milk calcium.",
              1,
              "R",
            ],
            ["c", "Suggest one way to reduce sugar.", 1, "M"],
            [
              "c",
              "Example: choose plain cereal or fruit instead of syrup.",
              1,
              "A",
            ],
          ],
          "(a) Toast/eggs/banana. (b) Energy/protein/vitamins. (c) Plain cereal or fruit.",
          {
            parts: [
              { label: "a", prompt: "Name three items.", marks: 2 },
              { label: "b", prompt: "Explain roles.", marks: 2 },
              { label: "c", prompt: "Suggest sugar reduction.", marks: 2 },
            ],
            commonErrors: ["Only sugary items.", "No nutrient roles."],
          },
        ),
        {
          id: "pyppe-u2-l21-c2-q15",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A balanced plate aims for half vegetables. On a plate with 10 equal food sections, how many sections should be vegetables? (a) How many sections should be vegetables? (b) If the other half is split equally between grains and protein, how many sections are grains?",
          parts: [
            { label: "a", prompt: "Vegetable sections needed.", marks: 1 },
            { label: "b", prompt: "Grain sections needed.", marks: 1 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 5 },
              { label: "b", answer: 3 },
            ],
          },
          markscheme: ms(
            [
              [
                "method",
                "Halving and splitting",
                "Half of 10 is 5; the remaining 5 split equally gives about 3 per group.",
              ],
            ],
            [
              ["a", "Half of 10 sections is 5 vegetable sections.", 1, "M"],
              [
                "b",
                "The other 5 sections split between grains and protein gives about 3 grain sections (accepting 2 or 3 for approximate halves).",
                1,
                "M",
              ],
            ],
            "(a) 5 sections; (b) about 3 sections",
            ["Not halving the plate correctly."],
          ),
        },
        {
          id: "pyppe-u2-l21-c2-q16",
          difficulty: "core",
          totalMarks: 2,
          stem: "A student drinks 4 glasses of water on Monday and 6 glasses on Tuesday. (a) How many glasses did they drink across the two days? (b) If the goal is 8 glasses each day, how many more glasses are needed on Monday?",
          parts: [
            { label: "a", prompt: "Total glasses over two days.", marks: 1 },
            {
              label: "b",
              prompt: "Glasses short of goal on Monday.",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 10, unit: "glasses" },
              { label: "b", answer: 4, unit: "glasses" },
            ],
          },
          markscheme: ms(
            [
              [
                "method",
                "Adding and subtracting",
                "Add the two days; subtract Monday's amount from the goal.",
              ],
            ],
            [
              ["a", "4 plus 6 glasses gives 10 glasses total.", 1, "M"],
              [
                "b",
                "8 goal minus 4 drunk gives 4 more glasses needed on Monday.",
                1,
                "M",
              ],
            ],
            "(a) 10 glasses; (b) 4 glasses",
            ["Using Tuesday's amount instead of Monday's for part b."],
          ),
        },
      ],
    },
  ],
};
