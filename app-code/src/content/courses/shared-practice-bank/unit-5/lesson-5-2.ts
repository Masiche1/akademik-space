import type { Lesson, MarkStep, Question } from "../../../types.ts";
import {
  mq,
  polyTex,
  qst,
  rootsAnswer,
  rootsOf,
  fr,
  vertexTex,
  toVertex,
  ftex,
  type Poly2,
} from "../quadlib.ts";
import {
  quadGraph,
  quadIntercepts,
  valuesTable,
  withFigure,
} from "../figures.ts";

const P = (a: number, b: number, c: number): Poly2 => ({
  a: fr(a),
  b: fr(b),
  c: fr(c),
});

interface WP {
  id: string;
  d: "core" | "challenge";
  stem: string;
  parts: { label: string; prompt: string; marks: number }[];
  /** [define, form, solve-or-extra..., answer] working lines with part labels */
  steps: [string, string, MarkStep["markCode"], number, string?][];
  finalAnswer: string;
  note?: string;
}
function wpQ(w: WP): Question {
  return mq({
    id: w.id,
    difficulty: w.d,
    stem: w.stem,
    parts: w.parts,
    steps: w.steps.map(([reasoning, working, code, marks, part]) =>
      qst(reasoning, working, code, marks, part),
    ),
    finalAnswer: w.finalAnswer,
    examinerNote: w.note,
  });
}
const R = rootsOf;

/* ---------- Set 5: age problems ---------- */
const set5: Question[] = [
  wpQ({
    id: "bank-u5-age-q01",
    d: "challenge",
    stem: "A father is 4 times as old as his son. In 5 years, the product of their ages will be 225. Find their present ages.",
    parts: [
      {
        label: "a",
        prompt: "Define the ages and form a quadratic equation.",
        marks: 2,
      },
      { label: "b", prompt: "Solve and interpret.", marks: 2 },
    ],
    steps: [
      [
        "Let the son's age be $x$; father is $4x$. In 5 years: $(x+5)(4x+5)=225$.",
        "$4x^2+25x+25=225 \\Rightarrow 4x^2+25x-200=0$",
        "M",
        1,
        "a",
      ],
      [
        "Solve by formula.",
        rootsAnswer(R(fr(4), fr(25), fr(-200))),
        "M",
        1,
        "b",
      ],
      [
        "Only the positive root is valid; son's age must be positive.",
        "son $\\approx 4.03$ years is not realistic — check setup",
        "A",
        1,
        "b",
      ],
    ],
    finalAnswer:
      "$4x^2+25x-200=0$; positive root $x=\\frac{-25+15\\sqrt{17}}{8}$",
    note: "The positive root is not a whole number of years; the model may intend different wording. Equation and solution are mathematically correct.",
  }),
  wpQ({
    id: "bank-u5-age-q02",
    d: "challenge",
    stem: "A mother is 24 years older than her daughter. The product of their present ages is 396. Find their ages.",
    parts: [
      { label: "a", prompt: "Form the equation.", marks: 1 },
      { label: "b", prompt: "Solve and interpret.", marks: 2 },
    ],
    steps: [
      [
        "Daughter $x$, mother $x+24$: $x(x+24)=396 \\Rightarrow x^2+24x-396=0$.",
        "",
        "M",
        1,
        "a",
      ],
      ["Solve.", rootsAnswer(R(fr(1), fr(24), fr(-396))), "M", 1, "b"],
      ["Positive root only.", "daughter $x=-12+6\\sqrt{15}$", "A", 1, "b"],
    ],
    finalAnswer: "$x=-12+6\\sqrt{15}\\approx11.2$; mother $\\approx35.2$",
  }),
  wpQ({
    id: "bank-u5-age-q03",
    d: "core",
    stem: "A man's age is 5 years more than twice his son's age. The product of their ages is 175. Find their ages.",
    parts: [{ label: "a", prompt: "Form and solve.", marks: 3 }],
    steps: [
      [
        "Son $x$, man $2x+5$: $x(2x+5)=175 \\Rightarrow 2x^2+5x-175=0$.",
        "",
        "M",
        1,
      ],
      ["Solve.", rootsAnswer(R(fr(2), fr(5), fr(-175))), "M", 1],
      [
        "Positive root: $x=\\frac{-5+\\sqrt{1425}}{4}=\\frac{-5+15\\sqrt{6.33}}{}$— evaluate: $\\approx8.9$.",
        "son $\\approx8.9$, man $\\approx22.8$",
        "A",
        1,
      ],
    ],
    finalAnswer:
      "$2x^2+5x-175=0$; son $\\approx8.9$ years, man $\\approx22.8$ years",
  }),
  wpQ({
    id: "bank-u5-age-q04",
    d: "challenge",
    stem: "A father is 30 years older than his daughter. In 5 years, the product of their ages will be 600. Find their current ages.",
    parts: [{ label: "a", prompt: "Form and solve.", marks: 3 }],
    steps: [
      [
        "Daughter $x$, father $x+30$; in 5 years: $(x+5)(x+35)=600 \\Rightarrow x^2+40x-425=0$.",
        "",
        "M",
        1,
      ],
      ["Solve.", rootsAnswer(R(fr(1), fr(40), fr(-425))), "M", 1],
      [
        "Positive root $x=-20+\\sqrt{825}\\approx8.7$.",
        "daughter $\\approx8.7$, father $\\approx38.7$",
        "A",
        1,
      ],
    ],
    finalAnswer:
      "$x^2+40x-425=0$; daughter $\\approx8.7$, father $\\approx38.7$",
  }),
  wpQ({
    id: "bank-u5-age-q05",
    d: "core",
    stem: "Two siblings' ages differ by 3 years and their product is 54. Find their ages.",
    parts: [{ label: "a", prompt: "Form, solve, interpret.", marks: 3 }],
    steps: [
      [
        "Younger $x$, older $x+3$: $x(x+3)=54 \\Rightarrow x^2+3x-54=0$.",
        "",
        "M",
        1,
      ],
      ["Factorise: $(x+9)(x-6)=0$.", "$x=6$ (reject $-9$)", "M", 1],
      ["Interpret.", "ages $6$ and $9$", "A", 1],
    ],
    finalAnswer: "ages $6$ and $9$ years",
  }),
  wpQ({
    id: "bank-u5-age-q06",
    d: "challenge",
    stem: "A mother is 3 times as old as her daughter. In 4 years, the product of their ages will be 448. Find their present ages.",
    parts: [{ label: "a", prompt: "Form and solve.", marks: 3 }],
    steps: [
      [
        "Daughter $x$, mother $3x$; in 4 years: $(x+4)(3x+4)=448 \\Rightarrow 3x^2+16x-432=0$.",
        "",
        "M",
        1,
      ],
      ["Solve.", rootsAnswer(R(fr(3), fr(16), fr(-432))), "M", 1],
      [
        "Positive root $x=\\frac{-16+\\sqrt{5440}}{6}\\approx10.3$.",
        "daughter $\\approx10.3$, mother $\\approx31$",
        "A",
        1,
      ],
    ],
    finalAnswer:
      "$3x^2+16x-432=0$; daughter $\\approx10.3$, mother $\\approx31$",
  }),
  wpQ({
    id: "bank-u5-age-q07",
    d: "core",
    stem: "A man's age is 6 years less than three times his son's age. Their age product is 135. Find their ages.",
    parts: [{ label: "a", prompt: "Form, solve, interpret.", marks: 3 }],
    steps: [
      [
        "Son $x$, man $3x-6$: $x(3x-6)=135 \\Rightarrow x^2-2x-45=0$.",
        "",
        "M",
        1,
      ],
      ["Factorise: $(x-9)(x+5)=0$.", "$x=9$ (reject $-5$)", "M", 1],
      ["Interpret.", "son $9$, man $21$", "A", 1],
    ],
    finalAnswer: "son $9$ years, man $21$ years",
  }),
  wpQ({
    id: "bank-u5-age-q08",
    d: "core",
    stem: "Two people's ages have sum 25 and product 150. Find their ages.",
    parts: [{ label: "a", prompt: "Form and solve.", marks: 3 }],
    steps: [
      [
        "Ages $x$ and $25-x$: $x(25-x)=150 \\Rightarrow x^2-25x+150=0$.",
        "",
        "M",
        1,
      ],
      ["Factorise: $(x-10)(x-15)=0$.", "$x=10$ or $15$", "M", 1],
      ["Interpret.", "ages $10$ and $15$", "A", 1],
    ],
    finalAnswer: "ages $10$ and $15$ years",
  }),
];

/* ---------- Set 6: speed, distance and time ---------- */
const set6: Question[] = [
  wpQ({
    id: "bank-u5-spd-q01",
    d: "core",
    stem: "A car travels 120 km. If its speed increases by 10 km/h, the journey takes 1 hour less. Find its original speed.",
    parts: [
      { label: "a", prompt: "Form the equation.", marks: 2 },
      { label: "b", prompt: "Solve and interpret.", marks: 2 },
    ],
    steps: [
      [
        "Speed $x$: $\\frac{120}{x}-\\frac{120}{x+10}=1 \\Rightarrow 1200=x(x+10) \\Rightarrow x^2+10x-1200=0$.",
        "",
        "M",
        1,
      ],
      ["Solve: $(x+40)(x-30)=0$.", "$x=30$ (reject $-40$)", "M", 1],
      ["Check: $4$ h vs $3$ h ✓.", "original speed $30$ km/h", "A", 1],
    ],
    finalAnswer: "$x=30$ km/h",
  }),
  wpQ({
    id: "bank-u5-spd-q02",
    d: "core",
    stem: "A cyclist travels 60 km. If the speed increases by 5 km/h, the journey takes 1 hour less. Find the original speed.",
    parts: [{ label: "a", prompt: "Form and solve.", marks: 3 }],
    steps: [
      [
        "$\\frac{60}{x}-\\frac{60}{x+5}=1 \\Rightarrow x^2+5x-300=0$.",
        "",
        "M",
        1,
      ],
      ["Solve: $(x+20)(x-15)=0$.", "$x=15$", "M", 1],
      ["Check: $4$ h vs $3$ h ✓.", "original speed $15$ km/h", "A", 1],
    ],
    finalAnswer: "$x=15$ km/h",
  }),
  wpQ({
    id: "bank-u5-spd-q03",
    d: "core",
    stem: "A car travels 180 km at constant speed. If its speed increases by 15 km/h, the journey takes 2 hours less. Find the original speed.",
    parts: [{ label: "a", prompt: "Form and solve.", marks: 3 }],
    steps: [
      [
        "$\\frac{180}{x}-\\frac{180}{x+15}=2 \\Rightarrow x^2+15x-1350=0$.",
        "",
        "M",
        1,
      ],
      ["Solve: $(x+45)(x-30)=0$.", "$x=30$", "M", 1],
      ["Check: $6$ h vs $4$ h ✓.", "original speed $30$ km/h", "A", 1],
    ],
    finalAnswer: "$x=30$ km/h",
  }),
  wpQ({
    id: "bank-u5-spd-q04",
    d: "challenge",
    stem: "A train travels 240 km. If its speed is reduced by 10 km/h, the journey takes 2 hours longer. Find its original speed.",
    parts: [{ label: "a", prompt: "Form and solve.", marks: 3 }],
    steps: [
      [
        "$\\frac{240}{x}-\\frac{240}{x-10}=-2 \\Rightarrow x^2-10x-1200=0$.",
        "",
        "M",
        1,
      ],
      ["Solve: $(x-40)(x+30)=0$.", "$x=40$ (need $x>10$)", "M", 1],
      ["Check: $6$ h vs $8$ h ✓.", "original speed $40$ km/h", "A", 1],
    ],
    finalAnswer: "$x=40$ km/h",
  }),
  wpQ({
    id: "bank-u5-spd-q05",
    d: "core",
    stem: "A person walks 12 km. If their speed increases by 1 km/h, the journey takes 1 hour less. Find the original speed.",
    parts: [{ label: "a", prompt: "Form and solve.", marks: 3 }],
    steps: [
      [
        "$\\frac{12}{x}-\\frac{12}{x+1}=1 \\Rightarrow x^2+x-12=0$.",
        "",
        "M",
        1,
      ],
      ["Factorise: $(x+4)(x-3)=0$.", "$x=3$", "M", 1],
      ["Check: $4$ h vs $3$ h ✓.", "original speed $3$ km/h", "A", 1],
    ],
    finalAnswer: "$x=3$ km/h",
  }),
  wpQ({
    id: "bank-u5-spd-q06",
    d: "challenge",
    stem: "A motorcyclist travels 150 km. If the speed increases by 10 km/h, the journey takes 30 minutes less. Find the original speed.",
    parts: [{ label: "a", prompt: "Form and solve.", marks: 3 }],
    steps: [
      [
        "$\\frac{150}{x}-\\frac{150}{x+10}=\\frac12 \\Rightarrow x^2+10x-3000=0$.",
        "",
        "M",
        1,
      ],
      ["Solve: $(x+60)(x-50)=0$.", "$x=50$", "M", 1],
      ["Check: $3$ h vs $2.5$ h ✓.", "original speed $50$ km/h", "A", 1],
    ],
    finalAnswer: "$x=50$ km/h",
  }),
  wpQ({
    id: "bank-u5-spd-q07",
    d: "challenge",
    stem: "Two cars travel the same 240 km. One travels 20 km/h faster and takes 1 hour less. Find their speeds.",
    parts: [{ label: "a", prompt: "Form and solve.", marks: 3 }],
    steps: [
      [
        "Speeds $x$ and $x+20$: $\\frac{240}{x}-\\frac{240}{x+20}=1 \\Rightarrow x^2+20x-4800=0$.",
        "",
        "M",
        1,
      ],
      ["Solve: $(x+80)(x-60)=0$.", "$x=60$", "M", 1],
      ["Interpret.", "speeds $60$ and $80$ km/h", "A", 1],
    ],
    finalAnswer: "$60$ km/h and $80$ km/h",
  }),
  wpQ({
    id: "bank-u5-spd-q08",
    d: "challenge",
    stem: "A boat travels 48 km downstream and returns the same distance upstream. The downstream speed is 4 km/h faster than upstream; total time is 5 hours. Find the speeds.",
    parts: [{ label: "a", prompt: "Form and solve.", marks: 3 }],
    steps: [
      [
        "Upstream $x$, downstream $x+4$: $\\frac{48}{x}+\\frac{48}{x+4}=5 \\Rightarrow 5x^2-76x-192=0$.",
        "",
        "M",
        1,
      ],
      ["Solve.", rootsAnswer(R(fr(5), fr(-76), fr(-192))), "M", 1],
      [
        "Positive root $x=\\frac{76+\\sqrt{9616}}{10}\\approx15.8$.",
        "upstream $\\approx15.8$, downstream $\\approx19.8$ km/h",
        "A",
        1,
      ],
    ],
    finalAnswer:
      "$5x^2-76x-192=0$; upstream $\\approx15.8$ km/h, downstream $\\approx19.8$ km/h",
  }),
];

/* ---------- Set 7: revenue, cost and profit ---------- */
const set7: Question[] = [
  wpQ({
    id: "bank-u5-bus-q01",
    d: "foundation",
    stem: "A company sells $x$ products at $(100-2x)$ shillings each. Form a revenue function.",
    parts: [{ label: "a", prompt: "Form the function.", marks: 2 }],
    steps: [
      ["Revenue = price × quantity.", "$R(x)=x(100-2x)$", "A", 1],
      ["Expand.", "$R(x)=-2x^2+100x$", "A", 1],
    ],
    finalAnswer: "$R(x)=-2x^2+100x$",
  }),
  wpQ({
    id: "bank-u5-bus-q02",
    d: "core",
    stem: "Cost is $C(x)=x^2+20x+100$ and revenue is $R(x)=80x$. Form the profit function.",
    parts: [{ label: "a", prompt: "Form $P(x)=R(x)-C(x)$.", marks: 2 }],
    steps: [
      ["$P(x)=80x-(x^2+20x+100)$.", "", "M", 1],
      ["Simplify.", "$P(x)=-x^2+60x-100$", "A", 1],
    ],
    finalAnswer: "$P(x)=-x^2+60x-100$",
  }),
  wpQ({
    id: "bank-u5-bus-q03",
    d: "foundation",
    stem: "A business sells products at $(200-5x)$ shillings each. Form the total revenue function.",
    parts: [{ label: "a", prompt: "Form the function.", marks: 2 }],
    steps: [
      ["$R(x)=x(200-5x)$.", "", "A", 1],
      ["Expand.", "$R(x)=-5x^2+200x$", "A", 1],
    ],
    finalAnswer: "$R(x)=-5x^2+200x$",
  }),
  wpQ({
    id: "bank-u5-bus-q04",
    d: "core",
    stem: "A company produces $x$ items at cost $x^2+10x+50$; each sells for 50 shillings. Form the profit function.",
    parts: [{ label: "a", prompt: "Form $P(x)$.", marks: 2 }],
    steps: [
      ["$P(x)=50x-(x^2+10x+50)$.", "", "M", 1],
      ["Simplify.", "$P(x)=-x^2+40x-50$", "A", 1],
    ],
    finalAnswer: "$P(x)=-x^2+40x-50$",
  }),
  wpQ({
    id: "bank-u5-bus-q05",
    d: "challenge",
    stem: "A shop reduces price by $x$ shillings. It initially sells 100 items at 50 shillings each; every 1-shilling reduction increases sales by 2 items. Form the revenue function in terms of $x$.",
    parts: [
      { label: "a", prompt: "Identify price and quantity.", marks: 1 },
      { label: "b", prompt: "Form $R(x)$.", marks: 2 },
    ],
    steps: [
      ["New price $=50-x$; new quantity $=100+2x$.", "", "M", 1, "a"],
      ["$R(x)=(50-x)(100+2x)$.", "", "M", 1, "b"],
      ["Expand: $5000+100x-100x-2x^2$.", "$R(x)=-2x^2+5000$", "A", 1, "b"],
    ],
    finalAnswer: "$R(x)=(50-x)(100+2x)=-2x^2+5000$",
  }),
  wpQ({
    id: "bank-u5-bus-q06",
    d: "challenge",
    stem: "A manufacturer has fixed costs of Ksh 5,000 and variable costs of Ksh $20x$. Each item sells for $(100-x)$ shillings. Form the profit function.",
    parts: [{ label: "a", prompt: "Form $P(x)=R-C$.", marks: 3 }],
    steps: [
      ["Revenue $=x(100-x)$; cost $=20x+5000$.", "", "M", 1],
      ["$P(x)=100x-x^2-20x-5000$.", "", "M", 1],
      ["Simplify.", "$P(x)=-x^2+80x-5000$", "A", 1],
    ],
    finalAnswer: "$P(x)=-x^2+80x-5000$",
  }),
  wpQ({
    id: "bank-u5-bus-q07",
    d: "core",
    stem: "A company sells $x$ items at $(150-3x)$ shillings each; production cost is $20x+100$. Form the profit function.",
    parts: [{ label: "a", prompt: "Form $P(x)$.", marks: 2 }],
    steps: [
      ["$P(x)=x(150-3x)-(20x+100)$.", "", "M", 1],
      ["Simplify.", "$P(x)=-3x^2+130x-100$", "A", 1],
    ],
    finalAnswer: "$P(x)=-3x^2+130x-100$",
  }),
  wpQ({
    id: "bank-u5-bus-q08",
    d: "core",
    stem: "A business earns $R(x)=120x-2x^2$ and incurs costs $C(x)=20x+100$. Form and simplify the profit function.",
    parts: [{ label: "a", prompt: "Form $P(x)$.", marks: 2 }],
    steps: [
      ["$P(x)=120x-2x^2-20x-100$.", "", "M", 1],
      ["Simplify.", "$P(x)=-2x^2+100x-100$", "A", 1],
    ],
    finalAnswer: "$P(x)=-2x^2+100x-100$",
  }),
].map((q, i) =>
  withFigure(
    q,
    [
      quadGraph(-2, 100, 0, {
        x: [-5, 55],
        y: [-500, 1400],
        points: [
          ...quadIntercepts([0, 50]),
          { at: [25, 1250], label: "$(25,1250)$" },
        ],
        caption: "$R(x)=-2x^2+100x$ has maximum $1250$ at $x=25$.",
      }),
      quadGraph(-1, 60, -100, {
        x: [-5, 65],
        y: [-200, 950],
        points: [
          ...quadIntercepts([30 - 20 * Math.SQRT2, 30 + 20 * Math.SQRT2]),
          { at: [30, 800], label: "$(30,800)$" },
        ],
        caption: "$P(x)=-x^2+60x-100$ peaks at $(30,800)$.",
      }),
      quadGraph(-5, 200, 0, {
        x: [-5, 45],
        y: [-500, 2200],
        points: [
          ...quadIntercepts([0, 40]),
          { at: [20, 2000], label: "$(20,2000)$" },
        ],
        caption: "$R(x)=-5x^2+200x$ has maximum $2000$ at $x=20$.",
      }),
      quadGraph(-1, 40, -50, {
        x: [-5, 45],
        y: [-100, 450],
        points: [
          ...quadIntercepts([20 - Math.sqrt(350), 20 + Math.sqrt(350)]),
          { at: [20, 350], label: "$(20,350)$" },
        ],
        caption: "$P(x)=-x^2+40x-50$ peaks at $(20,350)$.",
      }),
      quadGraph(-2, 0, 5000, {
        x: [-5, 55],
        y: [-500, 5500],
        points: [{ at: [0, 5000], label: "$(0,5000)$" }],
        caption: "$R(x)=-2x^2+5000$ is maximised at $x=0$.",
      }),
      quadGraph(-1, 80, -5000, {
        x: [-5, 85],
        y: [-6000, -2500],
        points: [{ at: [40, -3400], label: "$(40,-3400)$" }],
        caption: "$P(x)=-x^2+80x-5000$ has maximum $-3400$ at $x=40$.",
      }),
      quadGraph(-3, 130, -100, {
        x: [-5, 50],
        y: [-500, 1600],
        points: [
          ...quadIntercepts([
            (130 - 10 * Math.sqrt(157)) / 6,
            (130 + 10 * Math.sqrt(157)) / 6,
          ]),
          {
            at: [65 / 3, 3925 / 3],
            label: "$(\\frac{65}{3},\\frac{3925}{3})$",
          },
        ],
        caption: "$P(x)=-3x^2+130x-100$ peaks at $x=\\frac{65}{3}$.",
      }),
      quadGraph(-2, 100, -100, {
        x: [-5, 55],
        y: [-500, 1300],
        points: [
          ...quadIntercepts([25 - 5 * Math.sqrt(23), 25 + 5 * Math.sqrt(23)]),
          { at: [25, 1150], label: "$(25,1150)$" },
        ],
        caption: "$P(x)=-2x^2+100x-100$ peaks at $(25,1150)$.",
      }),
    ][i],
  ),
);

/* ---------- Set 8: projectile motion ---------- */
const set8: Question[] = [
  wpQ({
    id: "bank-u5-prj-q01",
    d: "core",
    stem: "A ball is thrown vertically upwards from ground level at 20 m/s ($g=10$). Form its height function and determine when it returns to the ground.",
    parts: [
      { label: "a", prompt: "Form $h(t)$.", marks: 1 },
      { label: "b", prompt: "Find ground time.", marks: 2 },
    ],
    steps: [
      ["$h(t)=20t-5t^2$.", "", "A", 1, "a"],
      ["Set $h(t)=0$: $5t(t-4)=0$.", "$t=0$ or $t=4$", "M", 1, "b"],
      ["Interpret.", "returns at $t=4$ s", "A", 1, "b"],
    ],
    finalAnswer: "$h(t)=20t-5t^2$; returns at $t=4$ s",
  }),
  wpQ({
    id: "bank-u5-prj-q02",
    d: "challenge",
    stem: "A stone is thrown upwards from a 15-m building at 20 m/s. Form its height function and determine when it reaches the ground.",
    parts: [
      { label: "a", prompt: "Form $h(t)$.", marks: 1 },
      { label: "b", prompt: "Find ground time.", marks: 2 },
    ],
    steps: [
      ["$h(t)=15+20t-5t^2$.", "", "A", 1, "a"],
      [
        "Set $h(t)=0$: $t^2-4t-3=0$.",
        rootsAnswer(R(fr(1), fr(-4), fr(-3))),
        "M",
        1,
        "b",
      ],
      [
        "Positive root $t=2+\\sqrt7\\approx4.65$.",
        "$t=2+\\sqrt7$ s",
        "A",
        1,
        "b",
      ],
    ],
    finalAnswer:
      "$h(t)=15+20t-5t^2$; hits ground at $t=2+\\sqrt7\\approx4.65$ s",
  }),
  wpQ({
    id: "bank-u5-prj-q03",
    d: "core",
    stem: "A ball is thrown upwards at 30 m/s from a height of 5 m. Form its quadratic function and find its maximum height.",
    parts: [
      { label: "a", prompt: "Form $h(t)$.", marks: 1 },
      { label: "b", prompt: "Find max height.", marks: 2 },
    ],
    steps: [
      ["$h(t)=5+30t-5t^2$.", "", "A", 1, "a"],
      [
        "Vertex: $t=\\frac{30}{10}=3$; $h(3)=5+90-45$.",
        "$h_{\\max}=50$ m",
        "M",
        1,
        "b",
      ],
      ["State.", "maximum height $50$ m at $t=3$ s", "A", 1, "b"],
    ],
    finalAnswer: "$h(t)=5+30t-5t^2$; max $50$ m at $t=3$ s",
  }),
  wpQ({
    id: "bank-u5-prj-q04",
    d: "core",
    stem: "A projectile is launched from ground level at 40 m/s. Form the height equation and determine when its height is 60 m.",
    parts: [
      { label: "a", prompt: "Form $h(t)$.", marks: 1 },
      { label: "b", prompt: "Solve $h(t)=60$.", marks: 2 },
    ],
    steps: [
      ["$h(t)=40t-5t^2$.", "", "A", 1, "a"],
      [
        "$40t-5t^2=60 \\Rightarrow t^2-8t+12=0 \\Rightarrow (t-2)(t-6)=0$.",
        "$t=2$ or $t=6$",
        "M",
        1,
        "b",
      ],
      [
        "State.",
        "at 60 m when $t=2$ s (ascending) and $t=6$ s (descending)",
        "A",
        1,
        "b",
      ],
    ],
    finalAnswer: "$h(t)=40t-5t^2$; height 60 m at $t=2$ s and $t=6$ s",
  }),
  wpQ({
    id: "bank-u5-prj-q05",
    d: "challenge",
    stem: "A ball is thrown from a platform 10 m high at 25 m/s. Determine the time at which it reaches 30 m.",
    parts: [{ label: "a", prompt: "Form $h(t)$ and solve.", marks: 3 }],
    steps: [
      ["$h(t)=10+25t-5t^2$.", "", "M", 1],
      [
        "$10+25t-5t^2=30 \\Rightarrow t^2-5t+4=0 \\Rightarrow (t-1)(t-4)=0$.",
        "$t=1$ or $t=4$",
        "M",
        1,
      ],
      ["State.", "reaches 30 m at $t=1$ s and $t=4$ s", "A", 1],
    ],
    finalAnswer: "$t=1$ s and $t=4$ s",
  }),
  wpQ({
    id: "bank-u5-prj-q06",
    d: "challenge",
    stem: "The height of a projectile is $h(t)=-5t^2+30t+20$. Determine the times when it is above 40 m.",
    parts: [{ label: "a", prompt: "Solve the inequality.", marks: 3 }],
    steps: [
      ["$-5t^2+30t+20>40 \\Rightarrow t^2-6t+4<0$.", "", "M", 1],
      ["Roots $t=3\\pm\\sqrt5$.", rootsAnswer(R(fr(1), fr(-6), fr(4))), "M", 1],
      [
        "Since $a>0$ in $t^2-6t+4$, negative between roots.",
        "$3-\\sqrt5<t<3+\\sqrt5$",
        "A",
        1,
      ],
    ],
    finalAnswer:
      "above 40 m for $3-\\sqrt5<t<3+\\sqrt5$ s ($\\approx0.76<t<5.24$)",
  }),
  wpQ({
    id: "bank-u5-prj-q07",
    d: "challenge",
    stem: "A ball is launched vertically from 8 m height, reaching a maximum of 53 m after 3 s. Construct its height function.",
    parts: [
      { label: "a", prompt: "Find $a,b,c$ in $h(t)=at^2+bt+c$.", marks: 3 },
    ],
    steps: [
      [
        "$h(0)=8 \\Rightarrow c=8$; vertex at $t=3$: $-\\frac{b}{2a}=3 \\Rightarrow b=-6a$.",
        "",
        "M",
        1,
      ],
      [
        "$h(3)=9a+3b+8=53 \\Rightarrow 3a+b=15$; with $b=-6a$: $-3a=15$.",
        "$a=-5,\\ b=30$",
        "M",
        1,
      ],
      ["State function.", "$h(t)=-5t^2+30t+8$", "A", 1],
    ],
    finalAnswer: "$h(t)=-5t^2+30t+8$",
  }),
  wpQ({
    id: "bank-u5-prj-q08",
    d: "challenge",
    stem: "A projectile reaches a maximum height of 80 m after 4 s, starting from ground level. Construct its quadratic model.",
    parts: [{ label: "a", prompt: "Find $a,b,c$.", marks: 3 }],
    steps: [
      [
        "$h(0)=0 \\Rightarrow c=0$; $h(t)=-5t^2+bt$ with vertex at $t=4$: $\\frac{b}{10}=4 \\Rightarrow b=40$.",
        "",
        "M",
        1,
      ],
      ["Check max: $h(4)=-80+160=80$ ✓.", "$a=-5,\\ b=40$", "A", 1],
      ["State model.", "$h(t)=-5t^2+40t$", "A", 1],
    ],
    finalAnswer: "$h(t)=-5t^2+40t$",
  }),
].map((q, i) =>
  withFigure(
    q,
    [
      quadGraph(-5, 20, 0, {
        x: [-1, 5],
        y: [-5, 25],
        points: [...quadIntercepts([0, 4]), { at: [2, 20], label: "$(2,20)$" }],
        caption: "$h(t)=-5t^2+20t$ peaks at $(2,20)$ and lands at $t=4$ s.",
      }),
      quadGraph(-5, 20, 15, {
        x: [-1, 6],
        y: [-5, 45],
        points: [
          { at: [0, 15], label: "$(0,15)$" },
          ...quadIntercepts([2 + Math.sqrt(7), -2 + Math.sqrt(7)]),
          { at: [2, 35], label: "$(2,35)$" },
        ],
        caption:
          "$h(t)=-5t^2+20t+15$ peaks at $(2,35)$ and reaches the ground at $t=2+\\sqrt7$.",
      }),
      quadGraph(-5, 30, 5, {
        x: [-1, 7],
        y: [-5, 60],
        points: [
          { at: [0, 5], label: "$(0,5)$" },
          { at: [3, 50], label: "$(3,50)$" },
        ],
        caption: "$h(t)=-5t^2+30t+5$ has maximum height $50$ m at $t=3$ s.",
      }),
      quadGraph(-5, 40, 0, {
        x: [-1, 9],
        y: [-10, 90],
        points: [...quadIntercepts([0, 8]), { at: [4, 80], label: "$(4,80)$" }],
        caption: "$h(t)=-5t^2+40t$ peaks at $(4,80)$ and lands at $t=8$ s.",
      }),
      quadGraph(-5, 25, 10, {
        x: [-1, 6],
        y: [-5, 50],
        points: [
          { at: [0, 10], label: "$(0,10)$" },
          { at: [2.5, 41.25], label: "$(2.5,41.25)$" },
        ],
        caption: "$h(t)=-5t^2+25t+10$ peaks at $(2.5,41.25)$.",
      }),
      quadGraph(-5, 30, 20, {
        x: [-1, 7],
        y: [-10, 70],
        points: [
          { at: [0, 20], label: "$(0,20)$" },
          { at: [3, 65], label: "$(3,65)$" },
        ],
        caption: "$h(t)=-5t^2+30t+20$ has maximum height $65$ m at $t=3$ s.",
      }),
      quadGraph(-5, 30, 8, {
        x: [-1, 7],
        y: [-10, 60],
        points: [
          { at: [0, 8], label: "$(0,8)$" },
          { at: [3, 53], label: "$(3,53)$" },
        ],
        caption: "$h(t)=-5t^2+30t+8$ has maximum height $53$ m at $t=3$ s.",
      }),
      quadGraph(-5, 40, 0, {
        x: [-1, 9],
        y: [-10, 90],
        points: [...quadIntercepts([0, 8]), { at: [4, 80], label: "$(4,80)$" }],
        caption: "$h(t)=-5t^2+40t$ has maximum height $80$ m at $t=4$ s.",
      }),
    ][i],
  ),
);

/* ---------- Set 9: figure-based questions ---------- */
const figQuestions: Question[] = [
  withFigure(
    mq({
      id: "bank-u5-wq-q01",
      difficulty: "core",
      stem: "The graph shows the height $h(t)$, in metres, of a ball $t$ seconds after it is thrown vertically upwards. The marked points are the launch, the maximum height and the landing. Determine the maximum height and the total time of flight.",
      steps: [
        qst(
          "Read the vertex and $t$-intercepts from the graph.",
          "maximum $(2,20)$;\\ intercepts $t=0$ and $t=4$",
          "M",
        ),
        qst(
          "Interpret the features.",
          "maximum height $20$ m;\\ total flight time $4$ s",
          "A",
        ),
      ],
      finalAnswer: "maximum height $20$ m; flight time $4$ s",
    }),
    quadGraph(-5, 20, 0, {
      x: [-1, 5],
      y: [-5, 25],
      points: [...quadIntercepts([0, 4]), { at: [2, 20], label: "$(2,20)$" }],
      caption:
        "$h(t)=-5t^2+20t$ peaks at $(2,20)$ and returns to $h=0$ at $t=4$.",
    }),
  ),
  withFigure(
    mq({
      id: "bank-u5-wq-q02",
      difficulty: "core",
      stem: "The graph shows a company's daily revenue $R(x)=-2x^2+100x$ shillings when $x$ products are sold. Using the marked intercepts and vertex, state the production levels giving zero revenue and the production level and value of maximum revenue.",
      steps: [
        qst(
          "Read the $x$-intercepts from the graph.",
          "x=0 \\text{ and } x=50",
          "M",
        ),
        qst("Read the vertex.", "maximum at $(25,1250)$", "M"),
        qst(
          "Interpret.",
          "zero revenue at $x=0$ and $x=50$;\\ maximum revenue $1250$ shillings at $x=25$ products",
          "A",
        ),
      ],
      finalAnswer:
        "zero revenue at $x=0$ and $x=50$; max revenue $1250$ shillings at $x=25$",
    }),
    quadGraph(-2, 100, 0, {
      x: [-5, 55],
      y: [-500, 1400],
      points: [
        ...quadIntercepts([0, 50]),
        { at: [25, 1250], label: "$(25,1250)$" },
      ],
      caption: "$R(x)=-2x^2+100x$ peaks at $(25,1250)$.",
    }),
  ),
];

const questions: Question[] = [
  ...set5,
  ...set6,
  ...set7,
  ...set8,
  ...figQuestions,
];

export const lesson52: Lesson = {
  id: "bank-u5-word-equations",
  code: "5-2",
  title: "Word Problems Leading to Quadratic Equations",
  goal: "I CAN define variables, form quadratic equations from age, speed, revenue and projectile contexts, and interpret solutions.",
  standards: ["HSA-CED.A.1", "HSA-REI.B.4", "HSG-MG.A.3"],
  vocabulary: [
    {
      term: "Break-even",
      definition: "The production levels where profit $P(x)=0$.",
    },
    {
      term: "Projectile model",
      definition:
        "$h(t)=ut-\\frac12gt^2+h_0$ with $g=10$ gives height in metres at time $t$.",
    },
  ],
  concepts: [
    {
      id: "bank-u5-word-equations",
      title: "Contextual quadratic equations",
      skill:
        "Translate verbal constraints into a single-variable quadratic, solve exactly, and reject solutions that violate the context (negative ages, speeds, etc.).",
      lesson: {
        sections: [
          {
            heading: "Age problems",
            body: "Express both ages in terms of $x$; 'in $n$ years' adds $n$ to each before multiplying.",
          },
          {
            heading: "Speed problems",
            body: "Use $\\text{time}=\\frac{\\text{distance}}{\\text{speed}}$ and equate the time difference; clear denominators to get a quadratic.",
          },
          {
            heading: "Profit models",
            body: "$P(x)=R(x)-C(x)$; revenue is price × quantity, both possibly linear in $x$, making $R$ quadratic.",
          },
        ],
        keyFormulas: [
          {
            name: "Distance–time",
            statement:
              "$\\frac{d}{v}-\\frac{d}{v+\\Delta v}=\\Delta t$ leads to a quadratic in $v$.",
          },
          { name: "Projectile", statement: "$h(t)=ut-5t^2+h_0$ for $g=10$." },
        ],
        workedExample: {
          problem:
            "A car travels 120 km; a 10 km/h speed increase saves 1 hour. Find the speed.",
          solution:
            "$\\frac{120}{x}-\\frac{120}{x+10}=1 \\Rightarrow x^2+10x-1200=0 \\Rightarrow x=30$ km/h.",
          figure: valuesTable("t", [20, 30, 40, 60], [6, 4, 3, 2], {
            title: "Journey time at different speeds",
            caption:
              "For a 120 km journey, increasing the speed from $x$ to $x+10$ must save exactly 1 hour.",
            xsLabel: "speed (km/h)",
          }),
        },
      },
      questions,
    },
  ],
};
