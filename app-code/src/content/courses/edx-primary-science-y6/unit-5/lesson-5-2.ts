import type { Lesson } from "../../../types.ts";
import { dataGraph, processFigure } from "../figures.ts";

export const lesson52: Lesson = {
  id: "edps6-u5-lesson-5-2",
  code: "5.2",
  title: "Inherited Characteristics and Variation",
  goal: "I can inherited Characteristics and Variation with confidence.",
  standards: [
    "Pearson Edexcel International Primary Curriculum: Reproduction, Inheritance and Evolution",
  ],
  vocabulary: [
    {
      term: "Fair test",
      definition: "An investigation where only one variable is changed.",
    },
    {
      term: "Independent variable",
      definition: "The thing you deliberately change in an investigation.",
    },
    {
      term: "Dependent variable",
      definition: "The thing you measure or observe as a result.",
    },
    {
      term: "Conclusion",
      definition: "What the results show, linked back to the question.",
    },
  ],
  concepts: [
    {
      id: "edps6-u5-lesson-5-2-c1",
      title: "Inherited Characteristics and Variation — part 1",
      skill:
        "Apply inherited characteristics and variation skills and knowledge.",
      lesson: {
        sections: [
          {
            heading: "What you will learn",
            body: "In this lesson you will explore inherited characteristics and variation as part of reproduction, inheritance and evolution. You will learn the key ideas, see worked examples and then answer questions to check your understanding.",
            figure: processFigure([{"title":"In this lesson you will explore inh…","icon":"arrow-right"},{"title":"You will learn the key ideas, see w…","icon":"flask"}], { caption: "What you will learn" }),
          },
          {
            heading: "How to succeed",
            body: "Read each question carefully. For maths, show your working and give exact answers. For English, write in full sentences with accurate punctuation. For science and other subjects, use key vocabulary and explain your ideas clearly.",
            figure: processFigure([{"title":"Read each question carefully.","icon":"arrow-right"},{"title":"For maths, show your working and gi…","icon":"flask"},{"title":"For English, write in full sentence…","icon":"check-circle"},{"title":"For science and other subjects, use…","icon":"book-open"}], { caption: "How to succeed" }),
          },
        ],
        keyFormulas: [
          {
            name: "Key idea",
            statement:
              "Apply the main methods and facts for inherited characteristics and variation.",
          },
        ],
      },
      questions: [
        {
          id: "edps6-u5-l2c1q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is a controlled variable in testing which material insulates best?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Same volume of water" },
              { id: "b", text: "Material type" },
              { id: "c", text: "Temperature change" },
              { id: "d", text: "Time" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Working scientifically",
                statement: "Volume stays the same.",
              },
            ],
            steps: [
              { reasoning: "Volume stays the same.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(a)** Same volume of water",
          },
        },
        {
          id: "edps6-u5-l2c1q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is a food chain?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Shows who eats whom in an ecosystem" },
              { id: "b", text: "A list of foods" },
              { id: "c", text: "A type of plant" },
              { id: "d", text: "A cooking method" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Living things",
                statement: "Producer → consumer → predator.",
              },
            ],
            steps: [
              {
                reasoning: "Producer → consumer → predator.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Shows who eats whom in an ecosystem",
          },
        },
        {
          id: "edps6-u5-l2c1q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is rusting?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Iron reacting with oxygen and water" },
              { id: "b", text: "Iron melting" },
              { id: "c", text: "Iron dissolving" },
              { id: "d", text: "Iron freezing" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Materials",
                statement: "Rust needs oxygen + water.",
              },
            ],
            steps: [
              {
                reasoning: "Rust needs oxygen + water.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Iron reacting with oxygen and water",
          },
        },
        {
          id: "edps6-u5-l2c1q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "In a series circuit, what happens to current if one bulb breaks?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "All bulbs go out" },
              { id: "b", text: "Other bulbs stay on" },
              { id: "c", text: "Bulbs get brighter" },
              { id: "d", text: "Nothing changes" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Physical processes",
                statement: "Series = one path.",
              },
            ],
            steps: [
              { reasoning: "Series = one path.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(a)** All bulbs go out",
          },
        },
        {
          id: "edps6-u5-l2c1q5",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is evaporation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Liquid turning into gas" },
              { id: "b", text: "Gas turning into liquid" },
              { id: "c", text: "Solid turning into liquid" },
              { id: "d", text: "Liquid freezing" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Earth and space",
                statement: "Evaporation = liquid → gas.",
              },
            ],
            steps: [
              {
                reasoning: "Evaporation = liquid → gas.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Liquid turning into gas",
          },
        },
      ],
    },
    {
      id: "edps6-u5-lesson-5-2-c2",
      title: "Inherited Characteristics and Variation — part 2",
      skill:
        "Apply inherited characteristics and variation skills and knowledge.",
      lesson: {
        sections: [
          {
            heading: "What you will learn",
            body: "In this lesson you will explore inherited characteristics and variation as part of reproduction, inheritance and evolution. You will learn the key ideas, see worked examples and then answer questions to check your understanding.",
            figure: processFigure([{"title":"In this lesson you will explore inh…","icon":"arrow-right"},{"title":"You will learn the key ideas, see w…","icon":"flask"}], { caption: "What you will learn" }),
          },
          {
            heading: "How to succeed",
            body: "Read each question carefully. For maths, show your working and give exact answers. For English, write in full sentences with accurate punctuation. For science and other subjects, use key vocabulary and explain your ideas clearly.",
            figure: processFigure([{"title":"Read each question carefully.","icon":"arrow-right"},{"title":"For maths, show your working and gi…","icon":"flask"},{"title":"For English, write in full sentence…","icon":"check-circle"},{"title":"For science and other subjects, use…","icon":"book-open"}], { caption: "How to succeed" }),
          },
        ],
        keyFormulas: [
          {
            name: "Key idea",
            statement:
              "Apply the main methods and facts for inherited characteristics and variation.",
          },
        ],
      },
      questions: [
        {
          id: "edps6-u5-l2c2q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is a food chain?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Shows who eats whom in an ecosystem" },
              { id: "b", text: "A list of foods" },
              { id: "c", text: "A type of plant" },
              { id: "d", text: "A cooking method" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Living things",
                statement: "Producer → consumer → predator.",
              },
            ],
            steps: [
              {
                reasoning: "Producer → consumer → predator.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Shows who eats whom in an ecosystem",
          },
        },
        {
          id: "edps6-u5-l2c2q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is rusting?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Iron reacting with oxygen and water" },
              { id: "b", text: "Iron melting" },
              { id: "c", text: "Iron dissolving" },
              { id: "d", text: "Iron freezing" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Materials",
                statement: "Rust needs oxygen + water.",
              },
            ],
            steps: [
              {
                reasoning: "Rust needs oxygen + water.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Iron reacting with oxygen and water",
          },
        },
        {
          id: "edps6-u5-l2c2q3",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "In a series circuit, what happens to current if one bulb breaks?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "All bulbs go out" },
              { id: "b", text: "Other bulbs stay on" },
              { id: "c", text: "Bulbs get brighter" },
              { id: "d", text: "Nothing changes" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Physical processes",
                statement: "Series = one path.",
              },
            ],
            steps: [
              { reasoning: "Series = one path.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(a)** All bulbs go out",
          },
        },
        {
          id: "edps6-u5-l2c2q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What causes the seasons?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Earth's tilted axis orbiting the Sun" },
              { id: "b", text: "Distance from Sun only" },
              { id: "c", text: "The Moon's phases" },
              { id: "d", text: "Ocean currents" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Earth and space",
                statement: "Tilted axis → uneven heating.",
              },
            ],
            steps: [
              {
                reasoning: "Tilted axis → uneven heating.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Earth's tilted axis orbiting the Sun",
          },
        },
        {
          id: "edps6-u5-l2c2q5",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why repeat a measurement three times?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To check reliability and find anomalies" },
              { id: "b", text: "To waste time" },
              { id: "c", text: "To confuse results" },
              { id: "d", text: "Once is always enough" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Working scientifically",
                statement: "Repeats improve reliability.",
              },
            ],
            steps: [
              {
                reasoning: "Repeats improve reliability.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** To check reliability and find anomalies",
          },
        },
        {
          id: "edx-primary-science-y6-lesson-5-2-q-q1",
          difficulty: "core",
          totalMarks: 4,
          stem: "The figure shows a line graph of readings recorded in five trials. Describe the overall trend in the data and suggest one reason that could explain it.",
          figure: dataGraph(
            [[1, 2], [2, 4], [3, 5], [4, 7], [5, 9]],
            {
              x: [0, 6],
              y: [0, 10],
              label: "readings",
              caption: "Inherited Characteristics and Variation — trial measurements.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Reading a line graph",
                statement: "A line graph shows how a measured quantity changes; describe the overall trend before interpreting what it means.",
              },
            ],
            steps: [
              { reasoning: "Reads individual values from the graph correctly (e.g. about 2 at trial 1 and 9 at trial 5)", marks: 1, markCode: "B" },
              { reasoning: "Identifies the overall upward trend across the five trials", marks: 1, markCode: "B" },
              { reasoning: "Describes the pattern precisely as an increase/steady rise rather than listing every point", marks: 1, markCode: "B" },
              { reasoning: "Suggests a plausible explanation that links to the increasing pattern", marks: 1, markCode: "R" },
            ],
            finalAnswer: "The readings rise steadily from about 2 to 9 across the five trials, so the measured quantity increases over the trials.",
            commonErrors: [
              "Listing each point instead of describing the overall trend.",
              "Suggesting an explanation that is not linked to the increasing pattern.",
            ],
            examinerNote: "B marks for reading the trend; R mark for a plausible linked explanation.",
          },
        },
      ],
    },
  ],
};
