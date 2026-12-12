import type { Lesson } from "../../../types.ts";
import {
  barMagnetFigure,
  electromagnetFigure,
  generatorFigure,
  motorEffectFigure,
  transformerFigure,
} from "../figures.ts";

export const lessonp63: Lesson = {
  id: "ciep-u6-lesson-6-3",
  code: "6-3",
  title: "Magnetism and Electromagnetism",
  goal: "I CAN describe magnetic fields, electromagnets and electromagnetic induction.",
  standards: ["0655 6.3"],
  vocabulary: [
    {
      term: "Magnetic field",
      definition: "Region around magnet where force acts on other magnets.",
    },
    {
      term: "Field lines",
      definition: "Lines showing field direction — emerge N, enter S.",
    },
    {
      term: "Electromagnet",
      definition: "Magnet made by current through coil.",
    },
    { term: "Solenoid", definition: "Coil of wire producing uniform field." },
    {
      term: "Fleming's left-hand rule",
      definition:
        "Motor effect: First finger Field, seCond Current, Thumb Motion.",
    },
    {
      term: "Fleming's right-hand rule",
      definition:
        "Generator: First finger Field, thuMb Motion, Center Current.",
    },
    {
      term: "Electromagnetic induction",
      definition: "EMF induced by changing magnetic field.",
    },
    {
      term: "Transformer",
      definition: "Device changing AC voltage using induction.",
    },
  ],
  concepts: [
    {
      id: "ciep-u6-magnetic-fields",
      title: "Magnetic fields and electromagnets",
      skill: "Describe magnetic fields, electromagnets and motor effect.",
      lesson: {
        sections: [
          {
            heading: "Magnetic fields",
            figure: barMagnetFigure({
              caption:
                "Field lines emerge from the N pole and enter the S pole; like poles repel.",
            }),
            body: "Field lines emerge from north pole, enter south.\n\n- Like poles repel, unlike attract\n- Field strongest at poles\n- Earth has magnetic field — compass needle aligns",
          },
          {
            heading: "Electromagnets",
            figure: electromagnetFigure({
              caption:
                "A current-carrying coil around an iron core forms a temporary magnet.",
            }),
            body: "Current through coil → magnetic field.\n\n- Stronger: more turns, more current, iron core\n- Solenoid: uniform field inside\n- Used in: cranes, relays, doorbells, MRI",
          },
          {
            heading: "Motor effect",
            figure: motorEffectFigure({
              caption:
                "A current-carrying conductor in a magnetic field experiences a force — Fleming's left-hand rule gives its direction.",
            }),
            body: "Current-carrying wire in magnetic field experiences force.\n\n**Fleming's left-hand rule**: First finger=Field, seCond finger=Current, Thumb=Motion (force).\n\nUsed in electric motors.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "How to make an electromagnet stronger?",
          figure: electromagnetFigure({
            caption:
              "Field strength rises with more turns, higher current and an iron core.",
          }),
          solution:
            "Increase current, add more coil turns, or insert iron core.",
        },
      },
      questions: [
        {
          id: "ciep-u6-magnetic-fields-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What happens between like magnetic poles?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Merge" },
              { id: "b", text: "Attract" },
              { id: "c", text: "Repel" },
              { id: "d", text: "Nothing" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Magnetism",
                statement: "Like repel.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{like repel}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Repel",
            commonErrors: ["Confusing with unlike poles."],
          },
        },
        {
          id: "ciep-u6-magnetic-fields-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two ways to strengthen an electromagnet.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Electromagnet",
                statement: "More current/turns/core.",
              },
            ],
            steps: [
              { reasoning: "Any two valid.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Increase current, increase number of coil turns, or add iron core.",
            commonErrors: ["Only one factor."],
          },
        },
        {
          id: "ciep-u6-magnetic-fields-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain Fleming's left-hand rule for motor effect.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Fleming",
                statement: "First=Field, seCond=Current, Thumb=Motion.",
              },
            ],
            steps: [
              { reasoning: "First finger=Field.", marks: 1, markCode: "M" },
              { reasoning: "seCond=Current.", marks: 1, markCode: "M" },
              { reasoning: "Thumb=Motion/force.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "First finger points in Field direction, seCond finger in Current direction — Thumb shows Motion/force direction.",
            commonErrors: ["Confusing with right-hand rule."],
          },
        },
        {
          id: "ciep-u6-magnetic-fields-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe magnetism and electromagnets.",
          parts: [
            { label: "a", prompt: "Magnetic field properties.", marks: 3 },
            { label: "b", prompt: "Electromagnet construction.", marks: 3 },
            { label: "c", prompt: "Motor effect and use.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Magnetism",
                statement:
                  "Field lines; electromagnet=current+coil; motor effect.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Field lines N→S.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Like repel unlike attract.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Current through coil.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Iron core optional.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Strengthening factors.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Force on current wire.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Fleming's rule.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Electric motors.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) field N→S (b) coil+current+core (c) motor effect",
            commonErrors: ["In (c) wrong hand rule."],
          },
        },
        {
          id: "ciep-u6-magnetic-fields-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Magnetic field lines outside a magnet run from:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "North to south" },
              { id: "b", text: "Equator to pole" },
              { id: "c", text: "South to north" },
              { id: "d", text: "Pole to pole inside only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Field lines",
                statement: "Outside a magnet they run N to S.",
              },
            ],
            steps: [
              {
                reasoning: "Recall field-line direction.",
                working: "N \\to S",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** North to south",
            commonErrors: ["Reversing the field-line direction."],
          },
        },
        {
          id: "ciep-u6-magnetic-fields-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "An electromagnet's coil turns are doubled while the current stays the same. By what factor does the magnetic field strength approximately increase?",
          response: {
            type: "numeric",
            parts: [{ label: "Factor", answer: 2, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Electromagnet",
                statement: "Strength increases with turns.",
              },
            ],
            steps: [
              {
                reasoning: "Field strength is proportional to turns.",
                working: "2 \\times \\text{turns}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the factor.",
                working: "2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2$",
            commonErrors: ["Thinking turns do not affect field strength."],
          },
        },
        {
          id: "ciep-u6-magnetic-fields-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Unlike magnetic poles:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Attract" },
              { id: "b", text: "Have no force" },
              { id: "c", text: "Repel" },
              { id: "d", text: "Cancel completely" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Magnetic poles",
                statement: "Unlike poles attract.",
              },
            ],
            steps: [
              {
                reasoning: "Recall pole interaction.",
                working: "\\text{unlike attract}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Attract",
            commonErrors: ["Swapping like and unlike pole behaviour."],
          },
        },
        {
          id: "ciep-u6-magnetic-fields-q8",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "The current through an electromagnet is doubled while the coil and core stay unchanged. By what factor does the field strength approximately increase?",
          response: {
            type: "numeric",
            parts: [{ label: "Factor", answer: 2, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Electromagnet",
                statement: "Strength increases with current.",
              },
            ],
            steps: [
              {
                reasoning: "Field strength is proportional to current.",
                working: "2 \\times \\text{current}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the factor.",
                working: "2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2$",
            commonErrors: [
              "Assuming resistance limits the change rather than field strength.",
            ],
          },
        },
        {
          id: "ciep-u6-magnetic-fields-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Fleming's left-hand rule is used to find the direction of:",
          figure: motorEffectFigure({
            caption:
              "Force direction on a current-carrying wire in a magnetic field.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Transformer turns ratio" },
              { id: "b", text: "Induced current" },
              { id: "c", text: "Magnetic flux" },
              { id: "d", text: "Force on a current-carrying conductor" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Fleming left-hand",
                statement: "Gives force direction for motor effect.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the left-hand rule purpose.",
                working: "\\text{force/motion}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Force on a current-carrying conductor",
            commonErrors: ["Using it for electromagnetic induction."],
          },
        },
        {
          id: "ciep-u6-magnetic-fields-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "The magnetic field inside a long solenoid is approximately:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Zero" },
              { id: "b", text: "Uniform" },
              { id: "c", text: "Weakest at the centre" },
              { id: "d", text: "Random" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Solenoid",
                statement: "Uniform field inside.",
              },
            ],
            steps: [
              {
                reasoning: "Recall solenoid field property.",
                working: "\\text{uniform}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Uniform",
            commonErrors: ["Thinking the field is strongest only at the ends."],
          },
        },
        {
          id: "ciep-u6-magnetic-fields-q11",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A solenoid has 400 turns wound over a length of 0.20 m. Calculate the turns per metre.",
          response: {
            type: "numeric",
            parts: [
              { label: "Turns per metre", answer: 2000, unit: "turns/m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Solenoid",
                statement: "Turns per unit length affects field strength.",
              },
            ],
            steps: [
              {
                reasoning: "Divide turns by length.",
                working: "400/0.20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the value.",
                working: "2000\\ \\text{turns/m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2000$ turns/m",
            commonErrors: ["Multiplying turns by length instead of dividing."],
          },
        },
        {
          id: "ciep-u6-magnetic-fields-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "An electromagnet is different from a permanent magnet because it:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cannot be switched off" },
              { id: "b", text: "Only works in vacuum" },
              {
                id: "c",
                text: "Is produced by current and can be switched off",
              },
              { id: "d", text: "Has no poles" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Electromagnet",
                statement: "Temporary magnet from current.",
              },
            ],
            steps: [
              {
                reasoning: "Recall electromagnet behaviour.",
                working: "\\text{current-controlled}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** Is produced by current and can be switched off",
            commonErrors: ["Thinking electromagnets are permanent."],
          },
        },
        {
          id: "ciep-u6-magnetic-fields-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "The current in a wire in a magnetic field is increased from 2 A to 6 A. By what factor does the motor-effect force approximately increase?",
          response: {
            type: "numeric",
            parts: [{ label: "Factor", answer: 3, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Motor effect",
                statement: "Force is proportional to current.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Force scales with current when field and length are fixed.",
                working: "6/2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the factor.",
                working: "3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$",
            commonErrors: ["Thinking the force is unchanged by current."],
          },
        },
        {
          id: "ciep-u6-magnetic-fields-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which device uses an electromagnet to lift scrap metal?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A mercury thermometer" },
              { id: "b", text: "A concave lens" },
              { id: "c", text: "An electromagnetic crane" },
              { id: "d", text: "A plane mirror" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Electromagnets",
                statement: "Used in cranes and relays.",
              },
            ],
            steps: [
              {
                reasoning: "Recall an electromagnet application.",
                working: "\\text{crane}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** An electromagnetic crane",
            commonErrors: [
              "Naming a device that does not use a magnetic field.",
            ],
          },
        },
        {
          id: "ciep-u6-magnetic-fields-q15",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "The current through an electromagnet increases from 3 A to 9 A while the coil and core stay unchanged. By what factor does the field strength approximately increase?",
          response: {
            type: "numeric",
            parts: [{ label: "Factor", answer: 3, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Electromagnet",
                statement: "Field strength proportional to current.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Field strength scales with current when turns and core are fixed.",
                working: "9/3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the factor.",
                working: "3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$",
            commonErrors: [
              "Assuming field strength stays constant when current changes.",
            ],
          },
        },
        {
          id: "ciep-u6-magnetic-fields-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Describe magnetic fields, electromagnets and the motor effect.",
          parts: [
            {
              label: "a",
              prompt:
                "State the direction of magnetic field lines outside a magnet.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain how to strengthen an electromagnet.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "State what Fleming's left-hand rule gives.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Magnetism",
                statement:
                  "Field N→S; electromagnet strength factors; left-hand motor rule.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Field lines emerge from north and enter south outside.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Like poles repel and unlike poles attract.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Increase current or number of turns.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "An iron core also strengthens the magnet.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "First finger field and seCond finger current.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Thumb gives force or motion direction.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) field lines N→S outside magnet (b) more current/turns or iron core (c) thumb gives force direction",
            commonErrors: [
              "Using Fleming's right-hand rule for the motor effect.",
            ],
          },
        },
      ],
    },
    {
      id: "ciep-u6-induction",
      title: "Electromagnetic induction",
      skill: "Explain induction and transformers.",
      lesson: {
        sections: [
          {
            heading: "Induction",
            figure: generatorFigure({
              caption:
                "A coil rotating in a magnetic field has changing flux, inducing an EMF.",
            }),
            body: "Changing magnetic field induces EMF in coil.\n\n- Faraday: relative motion or changing current\n- Lenz: induced current opposes change\n- EMF only when flux **changes**",
          },
          {
            heading: "Generator",
            figure: generatorFigure({
              caption:
                "Fleming's right-hand rule: First finger = Field, thuMb = Motion, seCond finger = Current.",
            }),
            body: "Coil rotating in magnetic field → AC output.\n\nFleming's right-hand rule: First=Field, thuMb=Motion, Center=Current.",
          },
          {
            heading: "Transformer",
            figure: transformerFigure({
              caption:
                "$V_p/V_s = N_p/N_s$ — mutual induction between the two coils on a shared core.",
            }),
            body: "Changes AC voltage. Vp/Vs = Np/Ns.\n\n- Step-up: more secondary turns → higher V\n- Step-down: fewer turns → lower V\n- Power conserved (ideal): VpIp = VsIs",
          },
        ],
        keyFormulas: [
          {
            name: "Transformer",
            statement: "$\\dfrac{V_p}{V_s} = \\dfrac{N_p}{N_s}$",
          },
        ],
        workedExample: {
          problem:
            "Transformer: primary 1000 turns at 230V, secondary 100 turns. Secondary voltage?",
          figure: transformerFigure({
            caption:
              "Step-down: $N_s = 100 < N_p = 1000$, so $V_s = 230 \\times 0.1 = 23$ V.",
          }),
          solution: "Vs = 230 × (100/1000) = 23 V (step-down).",
        },
      },
      questions: [
        {
          id: "ciep-u6-induction-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "When is EMF induced in a coil?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Changing magnetic field" },
              { id: "b", text: "Constant field" },
              { id: "c", text: "No field" },
              { id: "d", text: "DC current" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Induction",
                statement: "Changing flux induces EMF.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\Delta B \\to EMF",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Changing magnetic field",
            commonErrors: ["Static field induces nothing."],
          },
        },
        {
          id: "ciep-u6-induction-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What does a step-up transformer do?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Transformer",
                statement: "Increases voltage.",
              },
            ],
            steps: [
              {
                reasoning: "More secondary turns→higher V.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Increases voltage — secondary has more turns than primary.",
            commonErrors: ["Reversed step-up/step-down."],
          },
        },
        {
          id: "ciep-u6-induction-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A transformer has 500 primary turns, 2000 secondary turns, primary voltage 240V. Find secondary voltage.",
          figure: transformerFigure({
            caption:
              "Step-up: four times as many secondary turns → voltage multiplied by four.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Transformer",
                statement: "Vs = Vp × Ns/Np.",
              },
            ],
            steps: [
              { reasoning: "Vs = 240 × 2000/500.", marks: 1, markCode: "M" },
              { reasoning: "= 240 × 4 = 960 V.", marks: 1, markCode: "M" },
              { reasoning: "Correct.", marks: 1, markCode: "A" },
              { reasoning: "Unit V.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "960 V",
            commonErrors: ["Inverting turn ratio."],
          },
        },
        {
          id: "ciep-u6-induction-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain electromagnetic induction and transformers.",
          parts: [
            { label: "a", prompt: "When is EMF induced?", marks: 3 },
            { label: "b", prompt: "Describe generator.", marks: 3 },
            { label: "c", prompt: "Transformer principle.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Induction",
                statement: "Changing flux→EMF; transformer Vp/Vs=Np/Ns.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Changing magnetic field.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "EMF proportional to rate.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Coil rotates in field.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "AC output.", marks: 1, markCode: "M" },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              { part: "c", reasoning: "Vp/Vs=Np/Ns.", marks: 1, markCode: "M" },
              {
                part: "c",
                reasoning: "Step-up/down.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) changing flux (b) rotating coil→AC (c) V∝N",
            commonErrors: ["In (c) wrong ratio direction."],
          },
        },
        {
          id: "ciep-u6-induction-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Electromagnetic induction requires:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A permanent magnet only" },
              { id: "b", text: "A steady magnetic field" },
              { id: "c", text: "A DC supply only" },
              { id: "d", text: "A changing magnetic flux" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Induction",
                statement: "EMF induced by changing flux.",
              },
            ],
            steps: [
              {
                reasoning: "Recall Faraday's condition.",
                working: "\\Delta \\Phi \\to EMF",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** A changing magnetic flux",
            commonErrors: [
              "Thinking a stationary magnet in a coil induces current.",
            ],
          },
        },
        {
          id: "ciep-u6-induction-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "A transformer has primary voltage 120 V, secondary voltage 30 V and 800 primary turns. Calculate the secondary turns.",
          response: {
            type: "numeric",
            parts: [{ label: "Secondary turns", answer: 200, unit: "turns" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Transformer",
                statement: "$V_p/V_s = N_p/N_s$",
              },
            ],
            steps: [
              {
                reasoning: "Use $N_s/N_p = V_s/V_p$.",
                working: "N_s/800 = 30/120",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify the voltage ratio.",
                working: "30/120 = 0.25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate secondary turns.",
                working: "N_s = 0.25 \\times 800 = 200",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$200$ turns",
            commonErrors: ["Using the inverse ratio and obtaining 3200 turns."],
          },
        },
        {
          id: "ciep-u6-induction-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "A simple AC generator produces:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Static charge" },
              { id: "b", text: "No current" },
              { id: "c", text: "Steady DC only" },
              { id: "d", text: "Alternating current" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Generator",
                statement: "Rotating coil induces alternating current.",
              },
            ],
            steps: [
              {
                reasoning: "Recall generator output.",
                working: "\\text{AC}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Alternating current",
            commonErrors: ["Thinking a generator produces steady DC."],
          },
        },
        {
          id: "ciep-u6-induction-q8",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "An ideal transformer steps 12 V up to 240 V. If the secondary current is 0.5 A, calculate the primary current.",
          response: {
            type: "numeric",
            parts: [{ label: "Primary current", answer: 10, unit: "A" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power conservation",
                statement: "$V_pI_p = V_sI_s$",
              },
            ],
            steps: [
              {
                reasoning: "Equate input and output power.",
                working: "12 I_p = 240 \\times 0.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate the primary current.",
                working: "I_p = 120/12 = 10\\ \\text{A}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$10$ A",
            commonErrors: [
              "Assuming current stays the same in a step-up transformer.",
            ],
          },
        },
        {
          id: "ciep-u6-induction-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Fleming's right-hand rule is used for:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Series circuits" },
              { id: "b", text: "Ohm's law" },
              { id: "c", text: "Motor effect" },
              { id: "d", text: "Electromagnetic induction" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Fleming right-hand",
                statement: "Used for induced current direction.",
              },
            ],
            steps: [
              {
                reasoning: "Recall generator versus motor rules.",
                working: "\\text{right-hand for induction}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Electromagnetic induction",
            commonErrors: ["Confusing it with the left-hand motor rule."],
          },
        },
        {
          id: "ciep-u6-induction-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Lenz's law states that the induced current:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Always increases the change causing it" },
              { id: "b", text: "Depends only on resistance" },
              { id: "c", text: "Has no direction" },
              { id: "d", text: "Opposes the change producing it" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Lenz's law",
                statement: "Induced current opposes flux change.",
              },
            ],
            steps: [
              {
                reasoning: "Recall Lenz's law.",
                working: "\\text{opposes change}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Opposes the change producing it",
            commonErrors: ["Thinking induced current reinforces the change."],
          },
        },
        {
          id: "ciep-u6-induction-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "A transformer has 400 primary turns and 100 secondary turns. If the input voltage is 200 V, calculate the output voltage.",
          response: {
            type: "numeric",
            parts: [{ label: "Output voltage", answer: 50, unit: "V" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Transformer",
                statement: "$V_s = V_pN_s/N_p$",
              },
            ],
            steps: [
              {
                reasoning: "Use the turns ratio.",
                working: "V_s = 200 \\times 100/400",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the output voltage.",
                working: "V_s = 50\\ \\text{V}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$50$ V",
            commonErrors: ["Using $N_p/N_s$ and obtaining 800 V."],
          },
        },
        {
          id: "ciep-u6-induction-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "Transformers only work with:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Direct current" },
              { id: "b", text: "No current" },
              { id: "c", text: "Alternating current" },
              { id: "d", text: "Static electricity" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Transformer",
                statement: "Needs changing flux, so AC.",
              },
            ],
            steps: [
              {
                reasoning: "Recall transformer supply requirement.",
                working: "\\text{AC}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Alternating current",
            commonErrors: ["Thinking DC can drive a transformer continuously."],
          },
        },
        {
          id: "ciep-u6-induction-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A step-down transformer has input voltage 240 V and output voltage 12 V. If the input current is 2 A, calculate the output current assuming 100% efficiency.",
          response: {
            type: "numeric",
            parts: [{ label: "Output current", answer: 40, unit: "A" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power conservation",
                statement: "$V_pI_p = V_sI_s$",
              },
            ],
            steps: [
              {
                reasoning: "Equate input and output power.",
                working: "240 \\times 2 = 12 I_s",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate input power.",
                working: "480\\ \\text{W}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Find output current.",
                working: "I_s = 480/12 = 40\\ \\text{A}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$40$ A",
            commonErrors: ["Assuming output current equals input current."],
          },
        },
        {
          id: "ciep-u6-induction-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "A step-up transformer has:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Fewer secondary turns than primary turns" },
              { id: "b", text: "Equal voltage on both sides only" },
              { id: "c", text: "No primary coil" },
              { id: "d", text: "More secondary turns than primary turns" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Step-up transformer",
                statement: "$N_s>N_p$ gives higher voltage.",
              },
            ],
            steps: [
              {
                reasoning: "Recall step-up turn ratio.",
                working: "N_s > N_p",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** More secondary turns than primary turns",
            commonErrors: ["Reversing step-up and step-down ratios."],
          },
        },
        {
          id: "ciep-u6-induction-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A transformer has primary voltage 110 V and secondary voltage 220 V. The primary has 250 turns. Calculate the secondary turns.",
          response: {
            type: "numeric",
            parts: [{ label: "Secondary turns", answer: 500, unit: "turns" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Transformer",
                statement: "$N_s/N_p = V_s/V_p$",
              },
            ],
            steps: [
              {
                reasoning: "Use the voltage ratio.",
                working: "N_s/250 = 220/110",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify the ratio.",
                working: "220/110 = 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate secondary turns.",
                working: "N_s = 500",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$500$ turns",
            commonErrors: ["Using the inverse ratio and obtaining 125 turns."],
          },
        },
        {
          id: "ciep-u6-induction-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Explain electromagnetic induction, generators and transformers.",
          parts: [
            {
              label: "a",
              prompt: "State when an EMF is induced in a coil.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Describe how a simple generator produces AC.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "State the transformer voltage-turns relationship.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Induction",
                statement:
                  "Changing flux induces EMF; generator rotates coil; transformer V proportional to turns.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "An EMF is induced when magnetic flux changes.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "The induced current opposes the change by Lenz's law.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "A coil rotates in a magnetic field.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "The changing flux induces alternating current.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Voltage is proportional to number of turns.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "$V_p/V_s = N_p/N_s$ for an ideal transformer.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) changing flux induces EMF (b) rotating coil produces AC (c) $V_p/V_s=N_p/N_s$",
            commonErrors: [
              "Thinking a steady magnetic field can induce current.",
            ],
          },
        },
        {
          id: "ciep-u6-induction-q17",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "The figure shows an ideal transformer with primary coil $N_p = 400$ turns and secondary coil $N_s = 50$ turns. The primary is connected to a 230 V a.c. supply and the secondary drives a heater. (a) State whether the transformer is step-up or step-down, giving a reason. (b) Calculate the secondary voltage. (c) The heater dissipates 115 W — calculate the primary current assuming 100% efficiency. (d) Explain why the transformer cannot work on a steady d.c. supply.",
          figure: transformerFigure({
            caption:
              "Step-down transformer: fewer secondary turns than primary turns.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Transformer",
                statement:
                  "$V_p/V_s = N_p/N_s$ and $V_pI_p = V_sI_s$ for an ideal transformer.",
              },
            ],
            steps: [
              {
                reasoning: "Step-down because $N_s < N_p$ (50 < 400).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$V_s = V_p N_s/N_p = 230 \\times 50/400$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$V_s = 28.75$ V.", marks: 1, markCode: "A" },
              {
                reasoning: "Power conserved: $I_p = 115/230 = 0.5$ A.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A steady d.c. produces constant flux → no induced EMF in secondary.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) step-down, $N_s < N_p$ (b) $28.75$ V (c) $0.5$ A (d) d.c. gives constant flux so no induction",
            commonErrors: [
              "Inverting the turns ratio; forgetting power conservation for current.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u6-magnetic-fields-notes",
      title: "Magnetism and electromagnetism — revision notes",
      summary: "Fields, electromagnets, motor effect, induction, transformers.",
      sections: [
        {
          heading: "Key facts",
          body: "Field lines N→S. Like repel. Electromagnet=coil+current. Left-hand=motor; right-hand=generator. Transformer: V∝N.",
        },
        {
          heading: "Exam technique",
          body: "- EMF only when flux changes.\n- Step-up: Ns>Np.\n- AC needed for transformers.",
        },
      ],
    },
  ],
};
