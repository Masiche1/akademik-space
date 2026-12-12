import type { Lesson } from "../../../types.ts";
import { acctTable, emSpectrumFigure } from "../figures.ts";

export const lesson33: Lesson = {
  id: "phys10-u3-lesson-3-3",
  code: "3-3",
  title: "The Electromagnetic Spectrum",
  goal: "I CAN describe the EM spectrum and its applications.",
  standards: ["HS-PS4-3", "HS-PS4-5"],
  vocabulary: [
    { term: "Radio waves", definition: "Longest wavelength, lowest freq." },
    { term: "Microwaves", definition: "Heat food, radar." },
    { term: "Infrared", definition: "Heat radiation." },
    { term: "Visible", definition: "Colors we see." },
    { term: "UV/X-ray/gamma", definition: "High energy, dangerous." },
    { term: "Spectrum", definition: "All EM waves by wavelength." },
  ],
  concepts: [
    {
      id: "phys10-u3-em-spectrum",
      title: "The EM spectrum",
      skill: "Describe EM wave types and applications.",
      lesson: {
        sections: [
          {
            heading: "The spectrum",
            figure: emSpectrumFigure({
              caption:
                "The electromagnetic spectrum from radio (long $\\lambda$, low $f$) to gamma (short $\\lambda$, high $f$); all travel at $3 \\times 10^8$ m/s in vacuum.",
            }),
            body: "EM waves range from radio (long wavelength, low frequency) through microwaves, infrared, visible light, ultraviolet, X-rays to gamma rays (short wavelength, high frequency). All travel at light speed in vacuum.",
          },
          {
            heading: "Applications",
            figure: acctTable(
              ["Region", "Wavelength", "Common use"],
              [
                ["Radio", "longest", "broadcast, Wi-Fi"],
                ["Microwave", "cm", "cooking, radar"],
                ["Infrared", "longer than visible", "heat cameras, remotes"],
                ["Visible", "400–700 nm", "sight, photography"],
                ["Ultraviolet", "shorter than visible", "sterilising, vitamin D"],
                ["X-ray", "very short", "medical imaging"],
                ["Gamma", "shortest", "cancer treatment"],
              ],
              {
                caption: "Each EM region has signature applications matched to its energy.",
              },
            ),
            body: "Radio for communication, microwaves for cooking/radar, infrared for heat cameras, visible for sight, UV for sterilization (and sunburn), X-rays for medical imaging, gamma for cancer treatment.",
          },
        ],
        keyFormulas: [
          { name: "Spectrum order", statement: "Radio → gamma." },
          { name: "Speed", statement: "$3 \\times 10^8$ m/s all." },
          { name: "$v = f\\lambda$", statement: undefined },
        ],
        workedExample: {
          problem: "Which has higher frequency: red light or blue light?",
          figure: acctTable(
            ["Colour", "Wavelength", "Frequency"],
            [
              ["Red", "longer ($\\approx 700$ nm)", "lower"],
              ["Blue/violet", "shorter ($\\approx 450$ nm)", "higher"],
            ],
            {
              caption:
                "Since $v = f\\lambda$ and $v$ is the same in vacuum, shorter $\\lambda$ means higher $f$.",
            },
          ),
          solution:
            "Blue — within visible light, blue/violet have shorter wavelengths and higher frequencies than red.",
        },
      },
      questions: [
        {
          id: "phys10-u3-em-spectrum-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which has the longest wavelength?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "gamma rays",
              },
              {
                id: "b",
                text: "X-rays",
              },
              {
                id: "c",
                text: "radio waves",
              },
              {
                id: "d",
                text: "visible light",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Spectrum",
                statement: "Radio = longest wavelength.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Radio waves have the longest wavelengths in the EM spectrum.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** radio waves",
            commonErrors: ["Reversing the spectrum order."],
          },
        },
        {
          id: "phys10-u3-em-spectrum-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "X-rays are used in medicine for ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "cooking",
              },
              {
                id: "b",
                text: "imaging bones",
              },
              {
                id: "c",
                text: "communication",
              },
              {
                id: "d",
                text: "heating food",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "X-rays",
                statement: "Pass through soft tissue, blocked by bone.",
              },
            ],
            steps: [
              {
                reasoning:
                  "X-rays image bones because dense bone absorbs them while soft tissue lets them pass.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** imaging bones",
            commonErrors: ["Confusing with other EM uses."],
          },
        },
        {
          id: "phys10-u3-em-spectrum-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "The EM spectrum has 7 main regions. How many?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Regions",
                answer: 7,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Spectrum",
                statement: "Radio, micro, IR, visible, UV, X, gamma.",
              },
            ],
            steps: [
              {
                reasoning: "7 regions.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$7$",
            commonErrors: ["Missing one region."],
          },
        },
        {
          id: "phys10-u3-em-spectrum-q4",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Compare radio waves and gamma rays: wavelength, frequency, energy, and one application of each.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Spectrum",
                statement: "Opposite ends.",
              },
              {
                kind: "skill",
                name: "Compare",
                statement: "Properties + uses.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Radio: longest wavelength, lowest frequency/energy — used for communication. Gamma: shortest wavelength, highest frequency/energy — used in cancer treatment and sterilization.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both compared correctly across all properties.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**Radio: low energy/long λ; gamma: high energy/short λ.**",
            commonErrors: ["Swapping the properties."],
          },
        },
        {
          id: "phys10-u3-em-spectrum-q5",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The table lists two colours of visible light. Using $v = f\\lambda$ and the fact that all EM waves travel at $c = 3 \\times 10^8\\ \\text{m/s}$ in a vacuum, calculate the frequency of the blue light.",
          figure: acctTable(
            ["Colour", "Wavelength $\\lambda$"],
            [
              ["Red", "$700\\ \\text{nm}$"],
              ["Blue", "$450\\ \\text{nm}$"],
            ],
            {
              caption:
                "Visible wavelengths — convert nm to m ($1\\ \\text{nm} = 10^{-9}\\ \\text{m}$) before applying $f = c/\\lambda$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              {
                label: "Frequency of blue light",
                answer: 6.67e14,
                unit: "Hz",
                tolerance: 0.05e14,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Wave speed",
                statement: "$f = \\frac{c}{\\lambda}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Convert: $\\lambda = 450\\ \\text{nm} = 4.5 \\times 10^{-7}\\ \\text{m}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute into $f = c/\\lambda$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$f = \\frac{3 \\times 10^8}{4.5 \\times 10^{-7}} = 6.67 \\times 10^{14}\\ \\text{Hz}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$6.67 \\times 10^{14}\\ \\text{Hz}$",
            commonErrors: [
              "Forgetting the nm → m conversion.",
              "Multiplying by $\\lambda$ instead of dividing.",
            ],
          },
        },
      ],
    },
  ],
};
